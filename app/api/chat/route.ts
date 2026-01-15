import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

if (!process.env.GOOGLE_GEMINI_API_KEY) {
    throw new Error('Missing GOOGLE_GEMINI_API_KEY environment variable')
}

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY)
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' })

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { messages } = await req.json()

        // Convert messages to Gemini history format
        const history = messages.slice(0, -1).map((m: any) => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: m.content }]
        }))

        const lastMessage = messages[messages.length - 1].content

        const chat = model.startChat({
            history: [
                {
                    role: 'user',
                    parts: [{ text: "You are an expert portfolio builder assistant. Help the user create their portfolio content. Ask for details about their bio, education, experience, and projects. When you have enough information, you can offer to 'Generate Portfolio'. If the user agrees, generate a JSON structure with the data. Always be helpful and professional." }]
                },
                {
                    role: 'model',
                    parts: [{ text: "I understand. I'm ready to help you build your portfolio! What would you like to start with? We can discuss your professional background, or you can tell me about a specific project." }]
                },
                ...history
            ],
            generationConfig: {
                maxOutputTokens: 1000,
            },
        })

        const result = await chat.sendMessage(lastMessage)
        const response = await result.response
        const text = response.text()

        return NextResponse.json({ role: 'assistant', content: text })
    } catch (error) {
        console.error('Error in chat:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}
