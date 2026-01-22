import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import Experience from '@/lib/models/Experience'
import User from '@/lib/models/User'

export async function GET(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        await connectDB()
        const experiences = await Experience.find({ clerkUserId: userId }).sort({ startDate: -1 })

        return NextResponse.json({ experiences })
    } catch (error) {
        console.error('Error fetching experiences:', error)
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

        const experience = await Experience.create({
            userId: user._id,
            clerkUserId: userId,
            company: data.company,
            position: data.position,
            location: data.location,
            employmentType: data.employmentType,
            startDate: data.startDate,
            endDate: data.endDate,
            current: data.current || false,
            description: data.description,
            technologies: data.technologies || [],
            companyLogoUrl: data.companyLogoUrl,
        })

        return NextResponse.json({ success: true, experience })
    } catch (error) {
        console.error('Error creating experience:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}


