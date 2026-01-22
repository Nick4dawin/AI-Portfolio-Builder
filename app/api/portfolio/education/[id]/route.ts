import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import Education from '@/lib/models/Education'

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
        const education = await Education.findOneAndUpdate(
            { _id: id, clerkUserId: userId },
            { $set: data },
            { new: true }
        )

        if (!education) {
            return NextResponse.json({ error: 'Education not found' }, { status: 404 })
        }

        return NextResponse.json({ success: true, education })
    } catch (error) {
        console.error('Error updating education:', error)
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
        const education = await Education.findOneAndDelete({ _id: id, clerkUserId: userId })

        if (!education) {
            return NextResponse.json({ error: 'Education not found' }, { status: 404 })
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Error deleting education:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
