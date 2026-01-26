import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'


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

        // Convert to Base64
        const buffer = await file.arrayBuffer()
        const base64 = Buffer.from(buffer).toString('base64')
        const mimeType = file.type || 'image/png'
        const url = `data:${mimeType};base64,${base64}`

        return NextResponse.json({ success: true, url })
    } catch (error) {
        console.error('Logo upload error:', error)
        return NextResponse.json({ error: 'Upload failed' }, { status: 500 })
    }
}
