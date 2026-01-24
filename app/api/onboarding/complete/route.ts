import { NextRequest, NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import User from '@/lib/models/User'

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()
        const user = await currentUser()

        console.log('🎯 Onboarding complete called for userId:', userId)

        if (!userId || !user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        await connectDB()

        console.log('📋 Checking existing user before update...')
        const existingUser = await User.findOne({ clerkUserId: userId })
        console.log('Existing user found:', !!existingUser, 'current hasSeenOnboarding:', existingUser?.hasSeenOnboarding)

        // Use upsert with $setOnInsert for new users
        const result = await User.findOneAndUpdate(
            { clerkUserId: userId },
            {
                $set: { hasSeenOnboarding: true },
                $setOnInsert: {
                    username: user.username || `user${userId.slice(-6)}`,
                    displayName: `${user.firstName || 'User'} ${user.lastName || ''}`.trim(),
                    email: user.emailAddresses[0]?.emailAddress,
                    imageUrl: user.imageUrl,
                    credits: 10,
                    isLifetime: false,
                    selectedTemplate: 'professional',
                    socialLinks: [],
                }
            },
            {
                upsert: true,
                new: true
            }
        )

        // Verify the update by re-querying
        const verifyUser = await User.findOne({ clerkUserId: userId }).select('hasSeenOnboarding')
        console.log('✅ Onboarding marked as seen for user:', userId)
        console.log('   Result from findOneAndUpdate:', result?.hasSeenOnboarding)
        console.log('   Verified from database:', verifyUser?.hasSeenOnboarding)

        return NextResponse.json({
            success: true,
            hasSeenOnboarding: verifyUser?.hasSeenOnboarding
        })
    } catch (error) {
        console.error('❌ Error completing onboarding:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
