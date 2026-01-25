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

export async function analyzeForATS(text: string) {
  const prompt = `
    You are an expert Applicant Tracking System (ATS) auditor and Resume Coach. 
    Analyze the following resume text as an ATS would see it.
    
    Resume Text:
    ${text}
    
    Provide a strict and critical analysis in the following JSON format:
    {
      "score": number (0-100),
      "breakdown": {
        "completeness": number (0-30),
        "impact": number (0-40),
        "skills": number (0-30),
        "formatting": number (0-100, estimate based on text structure)
      },
      "feedback": [
        "string (specific, actionable advice - start with action verbs)",
        "string",
        "string"
      ],
      "keywords": {
        "found": ["string"],
        "missing": ["string (suggested industry keywords based on the content)"]
      }
    }
    
    Scoring Criteria:
    - 0-30 Completeness: Contact info, clear sections, education, experience present.
    - 0-40 Impact: Use of numbers, metrics, action verbs, and clear results.
    - 0-30 Skills: Relevance of hard/soft skills to the implied role.
    
    Return ONLY the valid JSON.
  `

  const result = await withRetry(async () => {
    const aiResult = await model.generateContent(prompt)
    const response = await aiResult.response
    return response.text()
  }, 3, 2000)

  try {
    const jsonString = result.replace(/```json\n?|\n?```/g, '').trim()
    return JSON.parse(jsonString)
  } catch (error) {
    console.error('Error parsing ATS Analysis response:', error)
    throw new Error('Failed to parse ATS analysis')
  }
}

/**
 * Generate a concise tagline from a longer bio
 */
export async function generateTagline(bio: string) {
  if (!bio || bio.length < 50) return bio

  const prompt = `
    Create a short, punchy professional tagline (maximum 200 characters) from this bio.
    The tagline should capture the essence of the person's expertise and value proposition.
    
    Bio:
    ${bio}
    
    Return ONLY the tagline text, nothing else. No quotes, no explanations.
  `

  try {
    const result = await withRetry(async () => {
      const aiResult = await model.generateContent(prompt)
      const response = await aiResult.response
      return response.text()
    }, 2, 1000)

    return result.trim().replace(/^["']|["']$/g, '') // Remove quotes if present
  } catch (error) {
    console.error('Error generating tagline:', error)
    return '' // Return empty string so user can input manually
  }
}

/**
 * Generate a system design architecture SVG
 */
export async function generateSystemDesignSVG(techStack: string[], description: string) {
  const prompt = `
    Create a clean, professional, and minimalist System Architecture Diagram in SVG format.
    
    Project Context:
    - Technologies: ${techStack.join(', ')}
    - Description: ${description}
    
    Requirements:
    - Use a modern, light-themed color palette (blues, greys, white).
    - Include standard architectural components (Client, Server, Database, External APIs, Microservices) as appropriate for the tech stack.
    - Use rectangles for services, cylinders for databases, and arrows for data flow.
    - Label components clearly.
    - The SVG should be responsive (viewBox="0 0 800 600").
    - Return ONLY the raw SVG code. No markdown code blocks, no explanations.
    - Ensure valid XML/SVG syntax.
  `

  try {
    const result = await withRetry(async () => {
      const aiResult = await model.generateContent(prompt)
      const response = await aiResult.response
      return response.text()
    }, 2, 2000)

    // Clean up response - remove potential markdown
    let svg = result.trim()
    if (svg.startsWith('```svg')) svg = svg.replace(/^```svg/, '').replace(/```$/, '')
    if (svg.startsWith('```xml')) svg = svg.replace(/^```xml/, '').replace(/```$/, '')

    return svg.trim()
  } catch (error) {
    console.error('Error generating system design SVG:', error)
    return null
  }
}
