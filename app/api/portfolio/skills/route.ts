import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { connectDB } from '@/lib/mongodb'
import Skill from '@/lib/models/Skill'
import User from '@/lib/models/User'

export async function GET(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        await connectDB()
        const skills = await Skill.find({ clerkUserId: userId })

        return NextResponse.json({ skills })
    } catch (error) {
        console.error('Error fetching skills:', error)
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

        const skill = await Skill.create({
            userId: user._id,
            clerkUserId: userId,
            name: data.name,
            category: data.category,
            proficiency: data.proficiency,
            icon: data.icon,
            yearsOfExperience: data.yearsOfExperience,
        })

        return NextResponse.json({ success: true, skill })
    } catch (error) {
        console.error('Error creating skill:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}


