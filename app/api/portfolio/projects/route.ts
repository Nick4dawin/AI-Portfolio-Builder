import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import Project from '@/lib/models/Project'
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

        const projects = await Project.find({ clerkUserId: userId }).sort({ startDate: -1 })

        return NextResponse.json({ projects })
    } catch (error) {
        console.error('Error fetching projects:', error)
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
        const user = await User.findOne({ clerkUserId: userId })

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 })
        }

        // Generate slug from title
        const slug = data.title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '')

        // Generate placeholder image if not provided
        const featuredImageUrl = data.featuredImageUrl ||
            `https://ui-avatars.com/api/?name=${encodeURIComponent(data.title)}&size=800&background=random&color=fff&bold=true&format=png&length=2`

        const project = await Project.create({
            userId: user._id,
            clerkUserId: userId,
            title: data.title,
            slug,
            shortDescription: data.shortDescription,
            fullDescription: data.fullDescription,
            featuredImage: {
                url: featuredImageUrl,
                alt: data.title
            },
            technologies: data.technologies || [],
            liveUrl: data.liveUrl,
            githubUrl: data.githubUrl,
            featured: data.featured || false,
            category: data.category,
            startDate: data.startDate,
        })

        return NextResponse.json({ success: true, project })
    } catch (error: any) {
        console.error('Error creating project:', error)
        if (error.code === 11000) {
            return NextResponse.json({ error: 'Project with this title already exists' }, { status: 400 })
        }
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
