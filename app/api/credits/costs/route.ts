import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { getAllCreditCosts } from '@/lib/credits'
import { connectDB } from '@/lib/mongodb'
import User from '@/lib/models/User'


export const dynamic = 'force-dynamic'

/**
 * Get credit costs and user's current balance
 */
export async function GET(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        await connectDB()
        const user = await User.findOne({ clerkUserId: userId })

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 })
        }

        const costs = getAllCreditCosts()

        return NextResponse.json({
            costs,
            balance: user.isLifetime ? Infinity : user.credits,
            isLifetime: user.isLifetime
        })
    } catch (error) {
        console.error('Error fetching credit costs:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
