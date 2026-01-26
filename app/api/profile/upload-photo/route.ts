import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'

import { connectDB } from '@/lib/mongodb'
import User from '@/lib/models/User'

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const formData = await req.formData()
        const photo = formData.get('photo') as File

        if (!photo) {
            return NextResponse.json({ error: 'No photo provided' }, { status: 400 })
        }

        // Convert to Base64
        const buffer = await photo.arrayBuffer()
        const base64 = Buffer.from(buffer).toString('base64')
        const mimeType = photo.type || 'image/jpeg'
        const avatarUrl = `data:${mimeType};base64,${base64}`

        // Update user's profile with avatar URL (Base64)
        await connectDB()
        await User.findOneAndUpdate(
            { clerkUserId: userId },
            { $set: { avatarUrl } }
        )

        return NextResponse.json({ success: true, avatarUrl })
    } catch (error) {
        console.error('Photo upload error:', error)
        return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
    }
}
