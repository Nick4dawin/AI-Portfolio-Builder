import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { createOrUpdateUser, getUserByClerkId } from '@/lib/portfolio-data'
import { connectDB } from '@/lib/mongodb'
import User from '@/lib/models/User'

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

        await connectDB()

        // Update the template in MongoDB
        const updatedUser = await User.findOneAndUpdate(
            { clerkUserId: userId },
            {
                $set: {
                    selectedTemplate: templateId,
                    'profile.selectedTemplate': templateId
                }
            },
            { new: true }
        )

        if (!updatedUser) {
            console.log('User not found in MongoDB')
            // Fallback: This shouldn't happen if user exists, but if it does, we might need to handle it.
            // But usually user should exist by now.
            return NextResponse.json({ error: 'User not found' }, { status: 404 })
        }

        console.log('Template updated successfully to:', templateId)

        return NextResponse.json({
            success: true,
            template: templateId
        })
    } catch (error) {
        console.error('Update template error:', error)
        return NextResponse.json({ error: 'Failed to update template' }, { status: 500 })
    }
}
