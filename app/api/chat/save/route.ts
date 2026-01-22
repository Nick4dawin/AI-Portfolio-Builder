import { NextRequest, NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs/server'
import { createSanityUser, adminClient } from '@/lib/sanity-admin'
import { sanityClient } from '@/lib/sanity'
import { GoogleGenerativeAI } from '@google/generative-ai'

if (!process.env.GOOGLE_GEMINI_API_KEY) {
    throw new Error('Missing GOOGLE_GEMINI_API_KEY environment variable')
}

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: 'gemini-3-flash-preview' })

function convertToPortableText(text: string) {
    if (!text) return []
    return [
        {
            _type: 'block',
            _key: Math.random().toString(36).substring(7),
            children: [
                {
                    _type: 'span',
                    _key: Math.random().toString(36).substring(7),
                    text: text,
                    marks: [],
                }
            ],
            markDefs: [],
            style: 'normal'
        }
    ]
}

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()
        const user = await currentUser()

        if (!userId || !user) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { messages } = await req.json()

        // Convert messages to text for analysis
        const conversation = messages.map((m: any) => `${m.role}: ${m.content}`).join('\n\n')

        // AI Extraction/Refinement Prompt
        const prompt = `
      Analyze the following conversation between a user and an AI assistant about their portfolio.
      Extract structured data to populate their portfolio.
      
      Conversation:
      ${conversation}
      
      Required JSON Structure (only include fields found in the conversation):
      {
        "personalInfo": {
          "fullName": "string",
          "bio": "string",
          "location": "string",
          "socialLinks": [{ "platform": "string", "url": "string" }]
        },
        "education": [{
          "school": "string",
          "degree": "string",
          "startDate": "string",
          "endDate": "string",
          "description": "string"
        }],
        "experience": [{
          "company": "string",
          "position": "string",
          "startDate": "string",
          "endDate": "string",
          "description": "string"
        }],
        "projects": [{
          "name": "string",
          "description": "string",
          "technologies": ["string"],
          "link": "string"
        }],
        "skills": ["string"]
      }
      
      Return ONLY the JSON.
    `

        const result = await model.generateContent(prompt)
        const response = await result.response
        const textResponse = response.text()
        const jsonString = textResponse.replace(/```json\n?|\n?```/g, '').trim()
        const data = JSON.parse(jsonString)

        // Save to Sanity (Logic reused/adapted from resume save)
        // 1. Ensure Sanity User Exists
        const email = user.emailAddresses[0]?.emailAddress
        const displayName = `${user.firstName || ''} ${user.lastName || ''}`.trim() || user.username || 'User'
        const username = user.username || userId.toLowerCase()

        const sanityUser = await createSanityUser({
            clerkUserId: userId,
            email,
            username,
            displayName,
            imageUrl: user.imageUrl,
        })

        const userRef = { _type: 'reference', _ref: sanityUser._id }

        // 2. Transaction to create/update
        const transaction = adminClient.transaction()

        // Update Profile
        if (data.personalInfo) {
            const existingProfile = await adminClient.fetch(
                `*[_type == "profile" && user._ref == $userId][0]._id`,
                { userId: sanityUser._id }
            )

            const profileDoc: any = {
                _type: 'profile',
                user: userRef,
            }
            if (data.personalInfo.bio) profileDoc.bio = data.personalInfo.bio
            if (data.personalInfo.bio && !data.personalInfo.tagline) profileDoc.tagline = data.personalInfo.bio.substring(0, 100)
            if (data.personalInfo.location) profileDoc.location = data.personalInfo.location

            if (existingProfile) {
                transaction.patch(existingProfile, p => p.set(profileDoc))
            } else {
                transaction.create(profileDoc)
            }
        }

        // Append Experience (don't delete existing)
        if (data.experience && Array.isArray(data.experience)) {
            data.experience.forEach((exp: any) => {
                transaction.create({
                    _type: 'experience',
                    user: userRef,
                    company: exp.company,
                    position: exp.position,
                    startDate: exp.startDate || new Date().toISOString(),
                    endDate: exp.endDate,
                    description: exp.description
                })
            })
        }

        // Append Education (don't delete existing)
        if (data.education && Array.isArray(data.education)) {
            data.education.forEach((edu: any) => {
                transaction.create({
                    _type: 'education',
                    user: userRef,
                    school: edu.school,
                    degree: edu.degree,
                    startDate: edu.startDate || new Date().toISOString(),
                    endDate: edu.endDate,
                    description: edu.description
                })
            })
        }

        // Projects
        if (data.projects && Array.isArray(data.projects)) {
            data.projects.forEach((proj: any) => {
                transaction.create({
                    _type: 'project',
                    user: userRef,
                    title: proj.name,
                    slug: { _type: 'slug', current: proj.name.toLowerCase().replace(/\s+/g, '-') + '-' + Math.random().toString(36).substring(7) },
                    description: convertToPortableText(proj.description),
                    shortDescription: proj.description?.substring(0, 200),
                    technologies: proj.technologies,
                    liveUrl: proj.link
                })
            })
        }

        await transaction.commit()

        return NextResponse.json({ success: true, parsed: data })
    } catch (error) {
        console.error('Error saving chat data:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
