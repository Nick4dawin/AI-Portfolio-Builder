import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const formData = await req.formData()
        const file = formData.get('file') as File

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 })
        }

        // Create uploads directory if it doesn't exist
        const uploadsDir = join(process.cwd(), 'public', 'uploads', userId, 'logos')
        await mkdir(uploadsDir, { recursive: true })

        // Generate unique filename
        const timestamp = Date.now()
        // Sanitize filename to remove spaces and special chars
        const safeName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_')
        const filename = `logo-${timestamp}-${safeName}`
        const filepath = join(uploadsDir, filename)

        // Save file
        const buffer = await file.arrayBuffer()
        await writeFile(filepath, Buffer.from(buffer))

        // Generate URL path
        const url = `/uploads/${userId}/logos/${filename}`

        return NextResponse.json({ success: true, url })
    } catch (error) {
        console.error('Logo upload error:', error)
        return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
    }
}
