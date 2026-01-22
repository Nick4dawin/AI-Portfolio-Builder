import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import Experience from '@/lib/models/Experience'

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
        const experience = await Experience.findOneAndUpdate(
            { _id: id, clerkUserId: userId },
            { $set: data },
            { new: true }
        )

        if (!experience) {
            return NextResponse.json({ error: 'Experience not found' }, { status: 404 })
        }

        return NextResponse.json({ success: true, experience })
    } catch (error) {
        console.error('Error updating experience:', error)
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
        const experience = await Experience.findOneAndDelete({ _id: id, clerkUserId: userId })

        if (!experience) {
            return NextResponse.json({ error: 'Experience not found' }, { status: 404 })
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Error deleting experience:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
