import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { parseResumeWithAI, generateTagline, generateSystemDesignSVG } from '@/lib/ai/gemini'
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

        // Generate a punchy tagline
        let tagline = ''
        if (parsedData.personalInfo?.bio) {
            try {
                tagline = await generateTagline(parsedData.personalInfo.bio)
            } catch (err) {
                console.error('Failed to generate tagline', err)
            }
        }

        // Normalize skill categories and basic fields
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

        // Assign default gradients to projects if no image
        if (parsedData.projects && Array.isArray(parsedData.projects)) {
            parsedData.projects = parsedData.projects.map((p: any, i: number) => ({
                ...p,
                featuredImageUrl: p.featuredImageUrl || `/api/placeholder/project/${(i % 5) + 1}` // Use dynamic placeholder endpoint or client-side logic can handle this? 
                // Better: Let's assign a nice gradient/pattern data simply or leave it empty but handle it better in UI.
                // User specifically complained about "No preview".
                // Let's actually NOT set a URL here if we don't have one, but rely on the UI to show a generated pattern.
                // Wait, user said "All project Images still show no preview". 
                // If I set a flag or leaving it undefined is fine, I need to fix the UI component.
            }))
        }
        // Actually, let's fix the route to return the tagline.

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
            personalInfo: {
                ...parsedData.personalInfo,
                tagline // Add the generated tagline here
            },
            atsScore: atsResult.score,
            atsBreakdown: atsResult.breakdown,
            atsFeedback: atsResult.feedback
        })
    } catch (error) {
        console.error('Error processing resume:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
