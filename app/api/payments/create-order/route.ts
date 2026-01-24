import { NextRequest, NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs/server'
import { razorpay } from '@/lib/razorpay'
import shortid from 'shortid'
import { Coupon } from '@/lib/models/Coupon'
import User from '@/lib/models/User'
import { connectDB } from '@/lib/mongodb'

// Define prices here or fetch from DB/Env
const PRICES: Record<string, number> = {
    credits_10: Number(process.env.NEXT_PUBLIC_PRICE_CREDITS_10) || 49,
    credits_100: Number(process.env.NEXT_PUBLIC_PRICE_CREDITS_100) || 399,
    credits_1000: Number(process.env.NEXT_PUBLIC_PRICE_CREDITS_1000) || 2999,
    lifetime: Number(process.env.NEXT_PUBLIC_PRICE_LIFETIME) || 2999,
}

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()
        if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const body = await req.json()
        let { itemId, couponCode } = body // itemId can be inferred

        // Check for Tester Coupons (Env-based)
        const TESTER_COUPONS = {
            [process.env.TESTER_COUPON_10 || '']: { item: 'credits_10', max: Number(process.env.TESTER_COUPON_10_MAX) || 100 },
            [process.env.TESTER_COUPON_100 || '']: { item: 'credits_100', max: Number(process.env.TESTER_COUPON_100_MAX) || 50 },
            [process.env.TESTER_COUPON_1000 || '']: { item: 'credits_1000', max: Number(process.env.TESTER_COUPON_1000_MAX) || 20 },
            [process.env.TESTER_COUPON_LIFETIME || '']: { item: 'lifetime', max: Number(process.env.TESTER_COUPON_LIFETIME_MAX) || 10 },
        }

        let isTesterCoupon = false
        if (!itemId && couponCode) {
            // "Code Only" Redemption (Inference)
            const match = TESTER_COUPONS[couponCode]
            if (match) {
                itemId = match.item
                isTesterCoupon = true
            }
        } else if (couponCode && TESTER_COUPONS[couponCode]?.item === itemId) {
            // Standard flow with correct item selected
            isTesterCoupon = true
        }

        // Validate itemId Exists (after inference)
        if (!PRICES[itemId]) {
            return NextResponse.json({ error: 'Invalid item or coupon' }, { status: 400 })
        }

        let amount = PRICES[itemId]
        let discount = 0
        let couponId = null

        if (isTesterCoupon) {
            amount = 0
        }

        await connectDB()

        if (isTesterCoupon && couponCode) {
            // Lazy create/check coupon in DB to track usage
            const match = TESTER_COUPONS[couponCode]
            let coupon = await Coupon.findOne({ code: couponCode })

            if (!coupon) {
                coupon = await Coupon.create({
                    code: couponCode,
                    discountType: 'percent',
                    value: 100,
                    maxUses: match.max,
                    usedCount: 0,
                    isActive: true,
                })
            }
        }


        // Validate Coupon
        if (couponCode) {
            const coupon = await Coupon.findOne({
                code: couponCode.toUpperCase(),
                isActive: true,
            })

            if (!coupon) {
                return NextResponse.json({ error: 'Invalid coupon code' }, { status: 400 })
            }

            if (coupon.expiresAt && new Date() > coupon.expiresAt) {
                return NextResponse.json({ error: 'Coupon expired' }, { status: 400 })
            }

            if (coupon.maxUses > 0 && coupon.usedCount >= coupon.maxUses) {
                return NextResponse.json({ error: 'Coupon limit reached' }, { status: 400 })
            }

            if (coupon.discountType === 'percent') {
                discount = (amount * coupon.value) / 100
            } else {
                discount = coupon.value
            }

            amount = Math.max(0, amount - discount)
            couponId = coupon._id
        }

        // If amount is 0, grant access immediately (100% off)
        if (amount === 0) {
            // Logic to grant access directly using the verify logic or similar
            // For now, simpler to return a special flag so frontend calls a "verify-free" endpoint
            // Or easier: Just process it here.

            const clerkUser = await currentUser()
            const email = clerkUser?.emailAddresses[0]?.emailAddress

            const mongoUser = await User.findOne({ clerkUserId: userId })
            if (!mongoUser) return NextResponse.json({ error: 'User not found' }, { status: 404 })

            const invoiceId = `free_${shortid.generate()}`

            if (itemId.startsWith('credits_')) {
                const creditsToAdd = parseInt(itemId.split('_')[1])
                mongoUser.credits += creditsToAdd
            } else if (itemId === 'lifetime') {
                mongoUser.isLifetime = true
            }

            mongoUser.billingHistory.push({
                invoiceId,
                amount: 0,
                currency: 'INR',
                status: 'paid',
                item: itemId,
                date: new Date(),
            })

            await mongoUser.save()

            // Update coupon usage
            if (couponId) {
                await Coupon.findByIdAndUpdate(couponId, { $inc: { usedCount: 1 } })
            }

            return NextResponse.json({
                success: true,
                free: true,
                message: 'Order processed successfully (100% discount)'
            })
        }

        // Create Razorpay Order
        const currency = 'INR'
        const options = {
            amount: Math.round(amount * 100), // Razorpay expects amount in paise
            currency,
            receipt: shortid.generate(),
            notes: {
                userId,
                itemId,
                couponCode: couponCode || '',
            }
        }

        const order = await razorpay.orders.create(options)

        return NextResponse.json({
            id: order.id,
            currency: order.currency,
            amount: order.amount,
            keyId: process.env.RAZORPAY_KEY_ID,
        })

    } catch (error) {
        console.error('Create Order Error:', error)
        return NextResponse.json({ error: 'Failed to create order' }, { status: 500 })
    }
}
