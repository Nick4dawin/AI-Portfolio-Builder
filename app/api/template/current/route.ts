import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import User from '@/lib/models/User'


export const dynamic = 'force-dynamic'

/**
 * GET /api/template/current
 * Fetch the user's currently selected template
 */
export async function GET() {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        await connectDB()

        const user = await User.findOne({ clerkUserId: userId }).lean()

        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            )
        }

        // Return selected template, default to 'professional' if not set
        return NextResponse.json({
            selectedTemplate: user.selectedTemplate || 'professional'
        })
    } catch (error) {
        console.error('[Template Current] Error:', error)
        return NextResponse.json(
            { error: 'Failed to fetch current template' },
            { status: 500 }
        )
    }
}
