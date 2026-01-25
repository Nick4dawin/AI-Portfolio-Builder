import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { generateSystemDesignSVG } from '@/lib/ai/gemini'

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { technologies, description } = await req.json()

        if (!technologies || !description) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        const svg = await generateSystemDesignSVG(technologies, description)

        if (!svg) {
            return NextResponse.json({ error: 'Failed to generate architecture' }, { status: 500 })
        }

        return NextResponse.json({ svg })

    } catch (error) {
        console.error('Error generating architecture:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
