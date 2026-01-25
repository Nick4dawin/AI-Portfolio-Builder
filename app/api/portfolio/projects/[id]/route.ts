import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import Project from '@/lib/models/Project'

export async function PUT(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { id } = await params
        const data = await req.json()

        await connectDB()

        // Update slug if title changed
        let updateData: any = {
            title: data.title,
            shortDescription: data.shortDescription,
            fullDescription: data.fullDescription,
            featuredImage: data.featuredImageUrl ? {
                url: data.featuredImageUrl,
                alt: data.title
            } : undefined,
            technologies: data.technologies || [],
            liveUrl: data.liveUrl,
            githubUrl: data.githubUrl,
            featured: data.featured || false,
            category: data.category,
            startDate: data.startDate,
        }

        if (data.title) {
            updateData.slug = data.title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-|-$/g, '')
        }

        const project = await Project.findOneAndUpdate(
            { _id: id, clerkUserId: userId },
            { $set: updateData },
            { new: true }
        )

        if (!project) {
            return NextResponse.json({ error: 'Project not found' }, { status: 404 })
        }

        return NextResponse.json({ success: true, project })
    } catch (error) {
        console.error('Error updating project:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function DELETE(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { id } = await params

        await connectDB()
        const project = await Project.findOneAndDelete({ _id: id, clerkUserId: userId })

        if (!project) {
            return NextResponse.json({ error: 'Project not found' }, { status: 404 })
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Error deleting project:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
