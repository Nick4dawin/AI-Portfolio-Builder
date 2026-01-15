import { auth } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'
import { sanityClient } from '@/lib/sanity'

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

        // Get user from Sanity
        const user = await sanityClient.fetch(
            `*[_type == "user" && clerkId == $userId][0]{
                _id,
                username
            }`,
            { userId }
        )

        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            )
        }

        // Get profile with selected template
        const profile = await sanityClient.fetch(
            `*[_type == "profile" && user._ref == $userId][0]{
                selectedTemplate
            }`,
            { userId: user._id }
        )

        return NextResponse.json({
            selectedTemplate: profile?.selectedTemplate || 'professional'
        })
    } catch (error) {
        console.error('[Template Current] Error:', error)
        return NextResponse.json(
            { error: 'Failed to fetch current template' },
            { status: 500 }
        )
    }
}
