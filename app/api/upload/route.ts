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
        const type = formData.get('type') as string // 'project' | 'experience' | 'education' | 'post'

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 })
        }

        // Create uploads directory if it doesn't exist
        const uploadsDir = join(process.cwd(), 'public', 'uploads', userId, type || 'misc')
        await mkdir(uploadsDir, { recursive: true })

        // Generate unique filename
        const timestamp = Date.now()
        const filename = `${timestamp}-${file.name.replace(/[^a-zA-Z0-9.-]/g, '_')}`
        const filepath = join(uploadsDir, filename)

        // Save file
        const buffer = await file.arrayBuffer()
        await writeFile(filepath, Buffer.from(buffer))

        // Generate URL path
        const fileUrl = `/uploads/${userId}/${type || 'misc'}/${filename}`

        return NextResponse.json({ success: true, url: fileUrl })
    } catch (error) {
        console.error('File upload error:', error)
        return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
    }
}
