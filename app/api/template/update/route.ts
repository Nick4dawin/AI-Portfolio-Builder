import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { adminClient } from '@/lib/sanity-admin'

/**
 * Update Template API
 * 
 * Updates the user's selected portfolio template
 */
export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()
        console.log('Template update - User ID:', userId)

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { templateId } = await req.json()
        console.log('Template ID:', templateId)

        if (!templateId) {
            return NextResponse.json({ error: 'Template ID required' }, { status: 400 })
        }

        // Find user's Sanity user document first
        const sanityUser = await adminClient.fetch(
            `*[_type == "portfolioUser" && clerkUserId == $userId][0]`,
            { userId }
        )

        console.log('Sanity user found:', !!sanityUser)

        // Find user's profile - try both clerkUserId and user reference
        let profile = await adminClient.fetch(
            `*[_type == "profile" && clerkUserId == $userId][0]`,
            { userId }
        )

        // If not found by clerkUserId, try by user reference
        if (!profile && sanityUser) {
            console.log('Profile not found by clerkUserId, trying by user reference')
            profile = await adminClient.fetch(
                `*[_type == "profile" && user._ref == $userRef][0]`,
                { userRef: sanityUser._id }
            )
        }

        console.log('Profile found:', !!profile)

        if (!profile) {
            console.log('Profile not found after all attempts')
            return NextResponse.json({ error: 'Profile not found' }, { status: 404 })
        }

        // Update the template
        console.log('Updating template to:', templateId)
        const updatedProfile = await adminClient
            .patch(profile._id)
            .set({ selectedTemplate: templateId })
            .commit()

        console.log('Template updated successfully')

        return NextResponse.json({
            success: true,
            profile: updatedProfile
        })
    } catch (error) {
        console.error('Update template error:', error)
        return NextResponse.json({ error: 'Failed to update template' }, { status: 500 })
    }
}
