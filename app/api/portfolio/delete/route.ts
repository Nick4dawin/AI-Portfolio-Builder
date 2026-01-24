import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import User from '@/lib/models/User'
import Project from '@/lib/models/Project'
import Experience from '@/lib/models/Experience'
import Education from '@/lib/models/Education'
import Skill from '@/lib/models/Skill'
import Post from '@/lib/models/Post'
import mongoose from 'mongoose'

/**
 * Delete Portfolio API
 * 
 * Deletes all portfolio data for the authenticated user from MongoDB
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

        await connectDB()

        // Find user
        const user = await User.findOne({ clerkUserId: userId })
        console.log('MongoDB user found:', !!user)

        if (!user) {
            console.log('User not found in MongoDB')
            return NextResponse.json({ error: 'User not found' }, { status: 404 })
        }

        // Use MongoDB transaction for atomicity
        const session = await mongoose.startSession()
        session.startTransaction()

        try {
            // Count documents before deletion
            const projectCount = await Project.countDocuments({ clerkUserId: userId }).session(session)
            const experienceCount = await Experience.countDocuments({ clerkUserId: userId }).session(session)
            const educationCount = await Education.countDocuments({ clerkUserId: userId }).session(session)
            const skillCount = await Skill.countDocuments({ clerkUserId: userId }).session(session)
            const postCount = await Post.countDocuments({ clerkUserId: userId }).session(session)

            console.log('Documents to delete:')
            console.log('  Projects:', projectCount)
            console.log('  Experience:', experienceCount)
            console.log('  Education:', educationCount)
            console.log('  Skills:', skillCount)
            console.log('  Posts:', postCount)

            // Delete all portfolio data from separate collections
            const [projectsResult, experienceResult, educationResult, skillsResult, postsResult] = await Promise.all([
                Project.deleteMany({ clerkUserId: userId }).session(session),
                Experience.deleteMany({ clerkUserId: userId }).session(session),
                Education.deleteMany({ clerkUserId: userId }).session(session),
                Skill.deleteMany({ clerkUserId: userId }).session(session),
                Post.deleteMany({ clerkUserId: userId }).session(session),
            ])

            console.log('Documents deleted:')
            console.log('  Projects:', projectsResult.deletedCount)
            console.log('  Experience:', experienceResult.deletedCount)
            console.log('  Education:', educationResult.deletedCount)
            console.log('  Skills:', skillsResult.deletedCount)
            console.log('  Posts:', postsResult.deletedCount)

            // Reset user profile data completely
            const updateResult = await User.findOneAndUpdate(
                { clerkUserId: userId },
                {
                    $set: {
                        tagline: '',
                        bio: '',
                        location: '',
                        avatarUrl: '',
                        resumeUrl: '',
                        socialLinks: [],
                        selectedTemplate: 'professional'
                    }
                },
                { new: true, session }
            )
            console.log('User profile reset:', !!updateResult)

            // Commit the transaction
            await session.commitTransaction()
            console.log('Transaction committed successfully')

            return NextResponse.json({
                success: true,
                message: 'Portfolio deleted successfully',
                deleted: {
                    projects: projectsResult.deletedCount,
                    experience: experienceResult.deletedCount,
                    education: educationResult.deletedCount,
                    skills: skillsResult.deletedCount,
                    posts: postsResult.deletedCount,
                    profileReset: true
                }
            })
        } catch (error) {
            // Abort transaction on error
            await session.abortTransaction()
            console.error('Transaction error:', error)
            throw error
        } finally {
            session.endSession()
        }
    } catch (error) {
        console.error('Delete portfolio error:', error)
        return NextResponse.json({ error: 'Failed to delete portfolio' }, { status: 500 })
    }
}
