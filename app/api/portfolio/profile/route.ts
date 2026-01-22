import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import User from '@/lib/models/User'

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

        return NextResponse.json({
            username: user.username,
            displayName: user.displayName,
            email: user.email,
            tagline: user.tagline,
            bio: user.bio,
            avatarUrl: user.avatarUrl,
            location: user.location,
            resumeUrl: user.resumeUrl,
            selectedTemplate: user.selectedTemplate,
            socialLinks: user.socialLinks,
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
