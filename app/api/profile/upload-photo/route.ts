import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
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

        // Create uploads directory if it doesn't exist
        const uploadsDir = join(process.cwd(), 'public', 'uploads', userId)
        await mkdir(uploadsDir, { recursive: true })

        // Generate unique filename
        const timestamp = Date.now()
        const filename = `avatar-${timestamp}.${photo.name.split('.').pop()}`
        const filepath = join(uploadsDir, filename)

        // Save file
        const buffer = await photo.arrayBuffer()
        await writeFile(filepath, Buffer.from(buffer))

        // Generate URL path
        const avatarUrl = `/uploads/${userId}/${filename}`

        // Update user's profile with avatar URL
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
