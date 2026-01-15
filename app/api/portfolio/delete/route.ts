import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { adminClient } from '@/lib/sanity-admin'

/**
 * Delete Portfolio API
 * 
 * Deletes all portfolio data for the authenticated user
 */
export async function DELETE(req: NextRequest) {
    console.log('🗑️ DELETE /api/portfolio/delete called')
    try {
        const { userId } = await auth()
        console.log('User ID:', userId)

        if (!userId) {
            console.log('Unauthorized - no userId')
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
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

        // Get user reference
        const userRef = profile.user?._ref || sanityUser?._id

        // Delete all related documents in a transaction
        const transaction = adminClient.transaction()

        // Delete profile
        transaction.delete(profile._id)

        // Helper function to get documents by both clerkUserId and user reference
        const getDocuments = async (type: string) => {
            // Try by clerkUserId first
            let docs = await adminClient.fetch(
                `*[_type == $type && clerkUserId == $userId]._id`,
                { type, userId }
            )

            // If nothing found and we have userRef, try by user reference
            if (docs.length === 0 && userRef) {
                docs = await adminClient.fetch(
                    `*[_type == $type && user._ref == $userRef]._id`,
                    { type, userRef }
                )
            }

            return docs
        }

        // Delete all projects
        const projects = await getDocuments('project')
        console.log('Projects to delete:', projects.length)
        projects.forEach((id: string) => transaction.delete(id))

        // Delete all experience
        const experience = await getDocuments('experience')
        console.log('Experience to delete:', experience.length)
        experience.forEach((id: string) => transaction.delete(id))

        // Delete all education
        const education = await getDocuments('education')
        console.log('Education to delete:', education.length)
        education.forEach((id: string) => transaction.delete(id))

        // Delete all skills
        const skills = await getDocuments('skill')
        console.log('Skills to delete:', skills.length)
        skills.forEach((id: string) => transaction.delete(id))

        // Delete all blog posts
        const posts = await getDocuments('post')
        console.log('Posts to delete:', posts.length)
        posts.forEach((id: string) => transaction.delete(id))

        // Note: We do NOT delete the portfolioUser document
        // That represents the Clerk user account and should persist
        // Only portfolio content is deleted

        // Commit the transaction
        console.log('Committing transaction...')
        await transaction.commit()
        console.log('Transaction committed successfully')

        return NextResponse.json({
            success: true,
            message: 'Portfolio deleted successfully',
            deleted: {
                profile: 1,
                projects: projects.length,
                experience: experience.length,
                education: education.length,
                skills: skills.length,
                posts: posts.length
            }
        })
    } catch (error) {
        console.error('Delete portfolio error:', error)
        return NextResponse.json({ error: 'Failed to delete portfolio' }, { status: 500 })
    }
}
