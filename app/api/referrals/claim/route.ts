import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import User from '@/lib/models/User'
import { connectDB } from '@/lib/mongodb'

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()
        if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

        const { code } = await req.json()
        if (!code) return NextResponse.json({ error: 'Code is required' }, { status: 400 })

        await connectDB()
        const currentUser = await User.findOne({ clerkUserId: userId })
        if (!currentUser) return NextResponse.json({ error: 'User not found' }, { status: 404 })

        if (currentUser.referredBy) {
            return NextResponse.json({ error: 'You have already been referred' }, { status: 400 })
        }

        if (currentUser.referralCode === code) {
            return NextResponse.json({ error: 'Cannot use your own code' }, { status: 400 })
        }

        const referrer = await User.findOne({ referralCode: code })
        if (!referrer) {
            return NextResponse.json({ error: 'Invalid referral code' }, { status: 400 })
        }

        // Apply Bonus
        const bonus = Number(process.env.NEXT_PUBLIC_REFERRAL_BONUS) || 10

        // Update Current User
        currentUser.referredBy = referrer.clerkUserId
        currentUser.credits += bonus

        // Update Referrer
        referrer.credits += bonus

        await Promise.all([currentUser.save(), referrer.save()])

        return NextResponse.json({
            success: true,
            message: `Referral applied! You and ${referrer.displayName || 'your friend'} earned ${bonus} credits.`
        })

    } catch (error) {
        console.error('Referral Claim Error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
