import { NextRequest, NextResponse } from 'next/server'
import { auth, currentUser } from '@clerk/nextjs/server'
import { GoogleGenerativeAI } from '@google/generative-ai'
import { getUserByClerkId, getUserPortfolio } from '@/lib/portfolio-data'
import { checkAndDeductCredits } from '@/lib/credits'

if (!process.env.GOOGLE_GEMINI_API_KEY) {
    throw new Error('Missing GOOGLE_GEMINI_API_KEY environment variable')
}

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY)

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        // Check and deduct credits before processing
        const creditResult = await checkAndDeductCredits(userId, 'AI_CHAT')
        if (!creditResult.success) {
            return NextResponse.json({ error: creditResult.error }, { status: 403 })
        }

        const { messages } = await req.json()

        // 1. Fetch User Context
        let userContext = "User has no portfolio data yet."
        let hasMissingSocialLinks = false

        try {
            const user = await currentUser()
            let username = user?.username || user?.firstName?.toLowerCase() || 'user'

            const sanityUser = await getUserByClerkId(userId)
            if (sanityUser?.username?.current) {
                username = sanityUser.username.current
            }

            const portfolio = await getUserPortfolio(username)
            if (portfolio) {
                hasMissingSocialLinks = !portfolio.profile?.socialLinks || portfolio.profile.socialLinks.length === 0

                userContext = `
                CURRENT PORTFOLIO STATE:
                - Name: ${portfolio.profile?.fullName}
                - Bio: ${portfolio.profile?.bio ? 'Present' : 'Missing'}
                - Experience: ${portfolio.experience?.length || 0} entries
                - Education: ${portfolio.education?.length || 0} entries
                - Skills: ${portfolio.skills?.length || 0} listed
                - Projects: ${portfolio.projects?.length || 0} listed
                - Social Links: ${portfolio.profile?.socialLinks?.length || 0} added
                
                MISSING DATA TO ASK FOR:
                ${!portfolio.profile?.bio ? '- Professional Summary/Bio' : ''}
                ${(portfolio.experience?.length || 0) === 0 ? '- Work Experience' : ''}
                ${(portfolio.skills?.length || 0) === 0 ? '- Key Skills' : ''}
                ${hasMissingSocialLinks ? '- Professional Social Links (LinkedIn, GitHub, etc.)' : ''}
                `
            }
        } catch (e) {
            console.error("Failed to load context", e)
        }

        // 2. Construct System Prompt

        const systemInstruction = `You are an expert Career Coach and Resume Builder AI.
        Your goal is to help the user build a high-scoring, professional resume and portfolio.
        
        CONTEXT:
        ${userContext}

        BEHAVIOR GUIDELINES:
        1. **Immediate Value**: Do NOT start with generic greetings like "Hello! How can I help?". Jump straight into the context.
        2. **Priority: Social Links**: ${hasMissingSocialLinks ? 'CRITICAL - The user has NO social links. Your FIRST message MUST ask them to provide their LinkedIn, GitHub, and other professional profile URLs. Say: "I noticed you haven\'t added your professional links yet. Could you share your LinkedIn, GitHub, or portfolio URLs? This will significantly strengthen your portfolio."' : ''}
        3. **Proactive Interviewing**: If the user's profile is empty or missing sections (see CONTEXT), ask ONE specific question to gather that info.
           - Example: "I noticed you haven't listed any work experience yet. What was your most recent role, and what were your key achievements there?"
        4. **Improvement**: If they provide short answers, ask follow-ups for impact/metrics.
        5. **Concise**: Keep responses short and conversational.
        6. **Structure**: If the user provides a big block of text, extract the key info and confirm.

        You are NOT just a chatbot. You are their proactive partner in building a career profile.`

        const model = genAI.getGenerativeModel({
            model: 'gemini-3-flash-preview',
            systemInstruction: systemInstruction
        })

        // 3. Convert messages to Gemini history
        // Google Gen AI requires the first message to be from 'user'
        let history = messages.slice(0, -1).map((m: any) => ({
            role: m.role === 'user' ? 'user' : 'model',
            parts: [{ text: m.content }]
        }))

        // Sanitize history: Ensure it starts with 'user'
        if (history.length > 0 && history[0].role === 'model') {
            // Remove the first model message if it exists without a preceding user message
            // OR prepend a dummy user message. Removing is safer for context flow usually, 
            // but prepending preserves the model's previous output. 
            // Let's remove it to adhere strictly to "user initiates" logic expected by API.
            history = history.slice(1)
        }

        const lastMessage = messages[messages.length - 1].content

        const chat = model.startChat({
            history: history,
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
