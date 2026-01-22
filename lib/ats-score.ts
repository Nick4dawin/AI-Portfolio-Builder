import { ExperienceProps, EducationProps, SkillsProps, ProfileProps } from '@/lib/templates/types'

export interface ATSScoreResult {
    score: number
    breakdown: {
        completeness: number
        impact: number
        skills: number
        formatting: number
    }
    feedback: string[]
}

export function calculateATSScore(data: {
    experiences?: ExperienceProps[]
    education?: EducationProps[]
    skills?: SkillsProps['skills']
    bio?: string
    fullName?: string
    email?: string
    phone?: string
    links?: any[]
}): ATSScoreResult {
    const feedback: string[] = []
    let completenessScore = 0
    let impactScore = 0
    let skillsScore = 0
    let formattingScore = 100 // Assumed good since structured data

    // 1. Completeness Check (30 points)
    if (data.fullName) completenessScore += 5
    if (data.email) completenessScore += 5
    if (data.phone) completenessScore += 2
    if (data.links && data.links.length > 0) completenessScore += 3
    if (data.bio && data.bio.length > 50) completenessScore += 5
    if (data.experiences && data.experiences.length > 0) completenessScore += 5
    if (data.education && data.education.length > 0) completenessScore += 5

    if (completenessScore < 30) feedback.push("Add missing contact info or summary to improve completeness.")

    // 2. Impact Analysis (Experience) (40 points)
    if (data.experiences && data.experiences.length > 0) {
        let actionVerbCount = 0
        let numberCount = 0
        let descLengthScore = 0

        data.experiences.forEach(exp => {
            const desc = exp.description || ''
            if (desc.length > 50) descLengthScore += 5

            // Very basic heuristic for action verbs and metrics
            if (/\b(created|developed|led|managed|increased|reduced|achieved|launched)\b/i.test(desc)) actionVerbCount++
            if (/\d+%|\$\d+|\d+ users|\d+ team/i.test(desc)) numberCount++
        })

        // Normalize scores
        const impactBase = Math.min(data.experiences.length * 10, 40) // Max 40
        impactScore = Math.min((actionVerbCount * 3 + numberCount * 5 + descLengthScore), 40)

        if (impactScore < 20) feedback.push("Use more action verbs and quantify results (e.g., 'Increased sales by 20%') in your experience.")
    } else {
        feedback.push("Add work experience to showcase your history.")
    }

    // 3. Skills Check (30 points)
    if (data.skills && data.skills.length > 0) {
        skillsScore = Math.min(data.skills.length * 2, 30)
        if (data.skills.length < 5) feedback.push("Add more relevant skills to match job descriptions.")
    } else {
        feedback.push("List your technical and soft skills.")
    }

    const totalScore = Math.round(completenessScore + impactScore + skillsScore)

    return {
        score: Math.min(totalScore, 100),
        breakdown: {
            completeness: completenessScore,
            impact: impactScore,
            skills: skillsScore,
            formatting: formattingScore
        },
        feedback: feedback.length > 0 ? feedback : ["Great job! Your resume looks strong."]
    }
}
