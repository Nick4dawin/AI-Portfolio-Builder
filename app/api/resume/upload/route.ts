import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { parseResumeWithAI } from '@/lib/ai/gemini'
import mammoth from 'mammoth'
import { extractText } from 'unpdf'
import { calculateATSScore } from '@/lib/ats-score'
import { checkAndDeductCredits } from '@/lib/credits'

async function extractTextFromPDF(buffer: Buffer): Promise<string> {
    try {
        // Convert Buffer to Uint8Array as required by unpdf
        const uint8Array = new Uint8Array(buffer)
        const { text } = await extractText(uint8Array, { mergePages: true })
        return text
    } catch (error) {
        console.error('Error extracting PDF text:', error)
        throw new Error('Failed to extract text from PDF')
    }
}

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Check and deduct credits before processing
        const creditResult = await checkAndDeductCredits(userId, 'RESUME_UPLOAD')
        if (!creditResult.success) {
            return NextResponse.json({ error: creditResult.error }, { status: 403 })
        }

        const formData = await req.formData()
        const file = formData.get('file') as File

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 })
        }

        let text = ''

        if (file.type === 'application/pdf') {
            const arrayBuffer = await file.arrayBuffer()
            const buffer = Buffer.from(arrayBuffer)
            text = await extractTextFromPDF(buffer)

            // Debug logging
            console.log('=== PDF TEXT EXTRACTION ===')
            console.log('Extracted text length:', text.length)
            console.log('First 500 characters:', text.substring(0, 500))
            console.log('===========================')
        } else if (file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            const arrayBuffer = await file.arrayBuffer()
            const buffer = Buffer.from(arrayBuffer)
            const result = await mammoth.extractRawText({ buffer })
            text = result.value

            console.log('=== DOCX TEXT EXTRACTION ===')
            console.log('Extracted text length:', text.length)
            console.log('First 500 characters:', text.substring(0, 500))
            console.log('============================')
        } else {
            return NextResponse.json({ error: 'Unsupported file format. Please upload PDF or DOCX.' }, { status: 400 })
        }

        // Process with AI
        console.log('Processing with AI...')
        const parsedData = await parseResumeWithAI(text)
        console.log('AI Response:', JSON.stringify(parsedData, null, 2))

        // Normalize skill categories
        if (parsedData.skills && Array.isArray(parsedData.skills)) {
            parsedData.skills = parsedData.skills.map((skill: any) => {
                if (typeof skill === 'string') {
                    return { name: skill, category: 'other' }
                }
                const category = skill.category?.toLowerCase() || 'other'
                const validCategories = ['frontend', 'backend', 'design', 'tools', 'soft', 'other']
                return {
                    name: skill.name,
                    category: validCategories.includes(category) ? category : 'other'
                }
            })
        }

        // Calculate ATS Score
        const atsResult = calculateATSScore({
            experiences: parsedData.experience,
            education: parsedData.education,
            skills: parsedData.skills,
            bio: parsedData.bio,
            fullName: parsedData.personalInfo?.name,
            email: parsedData.personalInfo?.email,
            phone: parsedData.personalInfo?.phone,
            links: parsedData.personalInfo?.links
        })

        return NextResponse.json({
            ...parsedData,
            atsScore: atsResult.score,
            atsBreakdown: atsResult.breakdown,
            atsFeedback: atsResult.feedback
        })
    } catch (error) {
        console.error('Error processing resume:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
