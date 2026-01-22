import { GoogleGenerativeAI } from '@google/generative-ai'

if (!process.env.GOOGLE_GEMINI_API_KEY) {
  throw new Error('Missing GOOGLE_GEMINI_API_KEY environment variable')
}

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY)

export const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

/**
 * Retry wrapper with exponential backoff
 */
async function withRetry<T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  delayMs: number = 1000
): Promise<T> {
  let lastError: Error | null = null

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      console.log(`Attempt ${attempt}/${maxAttempts}...`)
      return await fn()
    } catch (error) {
      lastError = error as Error
      console.error(`Attempt ${attempt} failed:`, error)

      if (attempt < maxAttempts) {
        const delay = delayMs * Math.pow(2, attempt - 1) // Exponential backoff
        console.log(`Retrying in ${delay}ms...`)
        await new Promise(resolve => setTimeout(resolve, delay))
      }
    }
  }

  throw lastError || new Error('All retry attempts failed')
}

export async function parseResumeWithAI(text: string) {
  const prompt = `
    You are an expert resume parser. Extract the following information from the resume text into a structured JSON format.
    
    Resume Text:
    ${text}
    
    Required JSON Structure:
    {
      "personalInfo": {
        "fullName": "string",
        "email": "string",
        "bio": "string (short professional summary)",
        "location": "string",
        "socialLinks": [
          { "platform": "string (e.g. GitHub, LinkedIn)", "url": "string" }
        ]
      },
      "education": [
        {
          "school": "string",
          "degree": "string",
          "fieldOfStudy": "string",
          "startDate": "YYYY-MM-DD",
          "endDate": "YYYY-MM-DD (or 'Present')",
          "description": "string"
        }
      ],
      "experience": [
        {
          "company": "string",
          "position": "string",
          "startDate": "YYYY-MM-DD",
          "endDate": "YYYY-MM-DD (or 'Present')",
          "description": "string (bullet points concatenated)"
        }
      ],
      "skills": [
        {
            "name": "string",
            "category": "string (one of: Frontend, Backend, Database, DevOps, Tools, Soft Skills, Other)"
        }
      ],
      "projects": [
        {
          "name": "string",
          "description": "string",
          "technologies": ["string"],
          "link": "string"
        }
      ]
    }
    
    Return ONLY the JSON. Do not include markdown formatting or explanations.
  `

  // Wrap AI call with retry logic
  const result = await withRetry(async () => {
    const aiResult = await model.generateContent(prompt)
    const response = await aiResult.response
    return response.text()
  }, 3, 1000)

  try {
    // Clean up markdown code blocks if present
    const jsonString = result.replace(/```json\n?|\n?```/g, '').trim()
    return JSON.parse(jsonString)
  } catch (error) {
    console.error('Error parsing AI response:', error)
    throw new Error('Failed to parse AI response')
  }
}
