import { NextRequest, NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs/server'
import { analyzeForATS, parseResumeWithAI } from '@/lib/ai/gemini'
import { extractText } from 'unpdf'
import mammoth from 'mammoth'
import { getUserPortfolio } from '@/lib/portfolio-data'
import User from '@/lib/models/User'
import { connectDB } from '@/lib/mongodb'
import { checkAndDeductCredits } from '@/lib/credits'

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const formData = await req.formData()
        const type = formData.get('type') as string // 'current' or 'upload'

        let text = ''

        if (type === 'current') {
            const user = await currentUser()
            let username = user?.username || user?.firstName?.toLowerCase() || 'user'
            // In a real app, we might need the Sanity username lookup here akin to dashboard page
            // For now, let's try to fetch portfolio data directly

            // Actually, we can just construct text from the portfolio object if we fetch it
            try {
                // We need to fetch the portfolio data first. 
                // Since getUserPortfolio needs a username, let's try to use the one from Clerk or passed in body
                // Ideally, we passed username in body, but let's assume we can fetch by clerk ID if we had that helper exposed
                // For now, let's rely on the client passing the full text constructed from the current portfolio
                // OR better: The client constructs the text string from the known state and sends it?
                // No, better to verify on backend.

                // Let's check if the request body has 'text' directly for 'current' mode
                // This simplifies things: Frontend formats the portfolio data into a string and sends it.
                text = formData.get('text') as string

                if (!text) {
                    return NextResponse.json({ error: 'No text provided for analysis' }, { status: 400 })
                }
            } catch (err) {
                return NextResponse.json({ error: 'Failed to fetch portfolio data' }, { status: 500 })
            }

        } else if (type === 'upload') {
            const file = formData.get('file') as File
            if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 })

            if (file.type === 'application/pdf') {
                const arrayBuffer = await file.arrayBuffer()
                const buffer = Buffer.from(arrayBuffer)
                const uint8Array = new Uint8Array(buffer)
                const { text: pdfText } = await extractText(uint8Array, { mergePages: true })
                text = pdfText
            } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
                const arrayBuffer = await file.arrayBuffer()
                const buffer = Buffer.from(arrayBuffer)
                const result = await mammoth.extractRawText({ buffer })
                text = result.value
            } else {
                return NextResponse.json({ error: 'Unsupported file type' }, { status: 400 })
            }
        } else {
            return NextResponse.json({ error: 'Invalid analysis type' }, { status: 400 })
        }

        if (!text || text.trim().length < 50) {
            return NextResponse.json({ error: 'Not enough text content to analyze' }, { status: 400 })
        }

        // Check and deduct credits using centralized utility
        const creditResult = await checkAndDeductCredits(userId, 'ATS_ANALYSIS')
        if (!creditResult.success) {
            return NextResponse.json({ error: creditResult.error }, { status: 403 })
        }

        // Perform AI Analysis
        const analysis = await analyzeForATS(text)

        return NextResponse.json(analysis)

    } catch (error) {
        console.error('ATS Analysis Error:', error)
        return NextResponse.json({ error: 'Analysis failed' }, { status: 500 })
    }
}
