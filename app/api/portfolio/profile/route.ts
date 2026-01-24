import { NextRequest, NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import User from '@/lib/models/User'

export async function GET(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        await connectDB()
        let user = await User.findOne({ clerkUserId: userId })

        if (!user) {
            // Auto-create user for "Fresh Start" or first-time login
            const clerkUser = await currentUser()
            const email = clerkUser?.emailAddresses[0]?.emailAddress
            const firstName = clerkUser?.firstName || 'User'
            const lastName = clerkUser?.lastName || ''

            // Generate a base username
            let baseUsername = (firstName + lastName).toLowerCase().replace(/[^a-z0-9]/g, '')
            if (!baseUsername) baseUsername = 'user'

            // Ensure uniqueness (simple approach for now, nanoid is better but trying to stay minimal)
            const { nanoid } = await import('nanoid')
            const uniqueSuffix = nanoid(5)
            const username = `${baseUsername}${uniqueSuffix}`

            user = await User.create({
                clerkUserId: userId,
                username: username,
                displayName: `${firstName} ${lastName}`.trim() || 'New User',
                email: email,
                imageUrl: clerkUser?.imageUrl,
                credits: 10, // Default credits
                isLifetime: false,
                selectedTemplate: 'professional',
                socialLinks: [],
            })
        }

        return NextResponse.json({
            username: user.username,
            displayName: user.displayName,
            email: user.email,
            tagline: user.tagline,
            bio: user.bio,
            avatarUrl: user.avatarUrl || user.imageUrl,
            location: user.location,
            resumeUrl: user.resumeUrl,
            selectedTemplate: user.selectedTemplate,
            socialLinks: user.socialLinks,
            credits: user.credits, // Return credits so frontend can update
            isLifetime: user.isLifetime,
        })
    } catch (error) {
        console.error('Error fetching profile:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const data = await req.json()

        await connectDB()

        const user = await User.findOneAndUpdate(
            { clerkUserId: userId },
            {
                $set: {
                    tagline: data.tagline,
                    bio: data.bio,
                    location: data.location,
                    resumeUrl: data.resumeUrl,
                    selectedTemplate: data.selectedTemplate,
                    socialLinks: data.socialLinks,
                },
            },
            { new: true }
        )

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 })
        }

        return NextResponse.json({ success: true, user })
    } catch (error) {
        console.error('Error updating profile:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
