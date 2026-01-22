import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import Post from '@/lib/models/Post'
import User from '@/lib/models/User'

export async function GET(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        await connectDB()
        const posts = await Post.find({ clerkUserId: userId }).sort({ publishedAt: -1 })

        return NextResponse.json({ posts })
    } catch (error) {
        console.error('Error fetching posts:', error)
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

        const post = await Post.create({
            userId: user._id,
            clerkUserId: userId,
            title: data.title,
            slug,
            excerpt: data.excerpt,
            content: data.content,
            featuredImageUrl: data.featuredImageUrl,
            category: data.category,
            publishedAt: data.published ? new Date() : undefined,
            readTime: data.readTime,
            tags: data.tags || [],
            published: data.published || false,
        })

        return NextResponse.json({ success: true, post })
    } catch (error: any) {
        console.error('Error creating post:', error)
        if (error.code === 11000) {
            return NextResponse.json({ error: 'Post with this title already exists' }, { status: 400 })
        }
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function PUT(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const data = await req.json()
        const { id, ...updateFields } = data

        await connectDB()

        // Update slug if title changed
        let updateData: any = { ...updateFields }
        if (data.title) {
            updateData.slug = data.title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/^-|-$/g, '')
        }

        // Set publishedAt if publishing for the first time
        if (data.published && !updateData.publishedAt) {
            updateData.publishedAt = new Date()
        }

        const post = await Post.findOneAndUpdate(
            { _id: id, clerkUserId: userId },
            { $set: updateData },
            { new: true }
        )

        if (!post) {
            return NextResponse.json({ error: 'Post not found' }, { status: 404 })
        }

        return NextResponse.json({ success: true, post })
    } catch (error) {
        console.error('Error updating post:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

export async function DELETE(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { searchParams } = new URL(req.url)
        const id = searchParams.get('id')

        if (!id) {
            return NextResponse.json({ error: 'ID required' }, { status: 400 })
        }

        await connectDB()
        const post = await Post.findOneAndDelete({ _id: id, clerkUserId: userId })

        if (!post) {
            return NextResponse.json({ error: 'Post not found' }, { status: 404 })
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Error deleting post:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
