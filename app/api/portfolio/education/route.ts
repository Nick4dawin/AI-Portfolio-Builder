import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import Education from '@/lib/models/Education'
import User from '@/lib/models/User'

export async function GET(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        await connectDB()
        const education = await Education.find({ clerkUserId: userId }).sort({ startDate: -1 })

        return NextResponse.json({ education })
    } catch (error) {
        console.error('Error fetching education:', error)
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

        const education = await Education.create({
            userId: user._id,
            clerkUserId: userId,
            institution: data.institution,
            degree: data.degree,
            field: data.field,
            startDate: data.startDate,
            endDate: data.endDate,
            current: data.current || false,
            description: data.description,
            logoUrl: data.logoUrl,
        })

        return NextResponse.json({ success: true, education })
    } catch (error) {
        console.error('Error creating education:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}


