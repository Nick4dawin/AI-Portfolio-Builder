import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import Skill from '@/lib/models/Skill'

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
        const skill = await Skill.findOneAndUpdate(
            { _id: id, clerkUserId: userId },
            { $set: data },
            { new: true }
        )

        if (!skill) {
            return NextResponse.json({ error: 'Skill not found' }, { status: 404 })
        }

        return NextResponse.json({ success: true, skill })
    } catch (error) {
        console.error('Error updating skill:', error)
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
        const skill = await Skill.findOneAndDelete({ _id: id, clerkUserId: userId })

        if (!skill) {
            return NextResponse.json({ error: 'Skill not found' }, { status: 404 })
        }

        return NextResponse.json({ success: true })
    } catch (error) {
        console.error('Error deleting skill:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
