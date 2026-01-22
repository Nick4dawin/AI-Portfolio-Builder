/**
 * Portfolio Completeness Scoring System
 * 
 * Calculates a 0-100% score based on portfolio completeness
 * and provides detailed analysis of missing elements
 */

export interface ScoreCategory {
    name: string
    score: number
    maxScore: number
    weight: number
    missing: string[]
}

export interface PortfolioScore {
    overall: number // 0-100
    categories: ScoreCategory[]
    level: 'critical' | 'needs-work' | 'good' | 'excellent'
}

export interface MissingElement {
    section: string
    item: string
    priority: 'critical' | 'recommended' | 'optional'
    studioLink: string
    description: string
}

/**
 * Calculate overall portfolio completeness score
 */
export function calculatePortfolioScore(portfolioData: any): PortfolioScore {
    const categories: ScoreCategory[] = []

    // Profile Basics (25% weight)
    const profileScore = calculateProfileScore(portfolioData.profile)
    categories.push({
        name: 'Profile Basics',
        score: profileScore.score,
        maxScore: profileScore.maxScore,
        weight: 25,
        missing: profileScore.missing
    })

    // Professional History (25% weight)
    const historyScore = calculateHistoryScore(portfolioData)
    categories.push({
        name: 'Professional History',
        score: historyScore.score,
        maxScore: historyScore.maxScore,
        weight: 25,
        missing: historyScore.missing
    })

    // Portfolio Content (30% weight)
    const contentScore = calculateContentScore(portfolioData.projects)
    categories.push({
        name: 'Portfolio Content',
        score: contentScore.score,
        maxScore: contentScore.maxScore,
        weight: 30,
        missing: contentScore.missing
    })

    // Additional Content (20% weight)
    const additionalScore = calculateAdditionalScore(portfolioData)
    categories.push({
        name: 'Additional Content',
        score: additionalScore.score,
        maxScore: additionalScore.maxScore,
        weight: 20,
        missing: additionalScore.missing
    })

    // Calculate weighted overall score
    const overall = categories.reduce((total, cat) => {
        const categoryPercent = (cat.score / cat.maxScore) * 100
        return total + (categoryPercent * cat.weight / 100)
    }, 0)

    // Determine level
    let level: 'critical' | 'needs-work' | 'good' | 'excellent'
    if (overall < 50) level = 'critical'
    else if (overall < 70) level = 'needs-work'
    else if (overall < 90) level = 'good'
    else level = 'excellent'

    return {
        overall: Math.round(overall),
        categories,
        level
    }
}

/**
 * Profile Basics Score (avatar, bio, tagline, location, email)
 */
function calculateProfileScore(profile: any) {
    const missing: string[] = []
    let score = 0
    const maxScore = 5

    if (profile?.avatar?.asset?.url) score++
    else missing.push('Profile avatar')

    if (profile?.bio && profile.bio.length > 50) score++
    else missing.push('Bio description')

    if (profile?.tagline) score++
    else missing.push('Professional tagline')

    if (profile?.location) score++
    else missing.push('Location')

    if (profile?.user?.email) score++
    else missing.push('Email address')

    return { score, maxScore, missing }
}

/**
 * Professional History Score (education + experience)
 */
function calculateHistoryScore(portfolioData: any) {
    const missing: string[] = []
    let score = 0
    const maxScore = 4

    const education = portfolioData.education || []
    const experience = portfolioData.experience || []

    // At least 1 education entry
    if (education.length > 0) {
        score++
        // Bonus for multiple entries
        if (education.length >= 2) score++
    } else {
        missing.push('At least 1 education entry')
    }

    // At least 1 experience entry
    if (experience.length > 0) {
        score++
        // Bonus for multiple entries
        if (experience.length >= 2) score++
    } else {
        missing.push('At least 1 work experience entry')
    }

    return { score, maxScore, missing }
}

/**
 * Portfolio Content Score (projects with images)
 */
function calculateContentScore(projects: any[]) {
    const missing: string[] = []
    let score = 0
    const maxScore = 6

    if (!projects || projects.length === 0) {
        missing.push('At least 3 projects')
        return { score: 0, maxScore, missing }
    }

    // At least 3 projects
    if (projects.length >= 3) score += 2
    else if (projects.length >= 1) score += 1
    else missing.push('At least 3 projects')

    // Projects with images
    const projectsWithImages = projects.filter(p => p.featuredImage?.asset?.url).length
    if (projectsWithImages >= 3) score += 2
    else if (projectsWithImages >= 1) score += 1
    else missing.push('Featured images for projects')

    // Projects with descriptions
    const projectsWithDesc = projects.filter(p => p.shortDescription && p.shortDescription.length > 50).length
    if (projectsWithDesc >= 2) score += 2
    else if (projectsWithDesc >= 1) score += 1
    else missing.push('Detailed project descriptions')

    return { score, maxScore, missing }
}

/**
 * Additional Content Score (skills, social links, blog)
 */
function calculateAdditionalScore(portfolioData: any) {
    const missing: string[] = []
    let score = 0
    const maxScore = 5

    const skills = portfolioData.skills || []
    const socialLinks = portfolioData.profile?.socialLinks || []
    const posts = portfolioData.posts || []

    // Skills
    if (skills.length >= 5) score += 2
    else if (skills.length >= 3) score += 1
    else missing.push('At least 5 skills')

    // Social Links
    if (socialLinks.length >= 2) score += 2
    else if (socialLinks.length >= 1) score += 1
    else missing.push('Social media links')

    // Blog Posts
    if (posts.length >= 1) score += 1
    else missing.push('Blog posts')

    return { score, maxScore, missing }
}

/**
 * Get detailed list of missing elements with priorities
 * Now includes per-entry field analysis
 */
export function getMissingElements(portfolioData: any): MissingElement[] {
    const missing: MissingElement[] = []
    const profile = portfolioData.profile || {}

    // Critical - Profile Basics
    if (!profile.avatar?.asset?.url) {
        missing.push({
            section: 'Profile',
            item: 'Profile Avatar',
            priority: 'critical',
            studioLink: '/dashboard/edit?tab=profile',
            description: 'Add a professional photo to personalize your portfolio'
        })
    }

    if (!profile.bio || profile.bio.length < 50) {
        missing.push({
            section: 'Profile',
            item: 'Bio Description',
            priority: 'critical',
            studioLink: '/dashboard/edit?tab=profile',
            description: 'Write a compelling bio about yourself (at least 50 characters)'
        })
    }

    if (!profile.tagline) {
        missing.push({
            section: 'Profile',
            item: 'Professional Tagline',
            priority: 'critical',
            studioLink: '/dashboard/edit?tab=profile',
            description: 'Add a tagline that summarizes your expertise'
        })
    }

    // Recommended - Professional History
    const education = portfolioData.education || []
    const experience = portfolioData.experience || []

    if (education.length === 0) {
        missing.push({
            section: 'Education',
            item: 'Education History',
            priority: 'recommended',
            studioLink: '/dashboard/edit?tab=education',
            description: 'Add your educational background'
        })
    } else {
        // Check individual education entries for missing fields
        education.forEach((edu: any, index: number) => {
            if (!edu.logo?.asset?.url) {
                missing.push({
                    section: 'Education',
                    item: `${edu.institution || `Entry ${index + 1}`} - Institution Logo`,
                    priority: 'optional',
                    studioLink: '/dashboard/edit?tab=education',
                    description: 'Add institution logo for better visual presentation'
                })
            }
            if (!edu.description) {
                missing.push({
                    section: 'Education',
                    item: `${edu.institution || `Entry ${index + 1}`} - Description`,
                    priority: 'recommended',
                    studioLink: '/dashboard/edit?tab=education',
                    description: 'Add description of your studies, achievements, or coursework'
                })
            }
        })
    }

    if (experience.length === 0) {
        missing.push({
            section: 'Experience',
            item: 'Work Experience',
            priority: 'recommended',
            studioLink: '/dashboard/edit?tab=experience',
            description: 'Add your professional work experience'
        })
    } else {
        // Check individual experience entries for missing fields
        experience.forEach((exp: any, index: number) => {
            if (!exp.companyLogo?.asset?.url) {
                missing.push({
                    section: 'Experience',
                    item: `${exp.company || `Entry ${index + 1}`} - Company Logo`,
                    priority: 'optional',
                    studioLink: '/dashboard/edit?tab=experience',
                    description: 'Add company logo for professional appearance'
                })
            }
            if (!exp.description) {
                missing.push({
                    section: 'Experience',
                    item: `${exp.company || `Entry ${index + 1}`} - Job Description`,
                    priority: 'recommended',
                    studioLink: '/dashboard/edit?tab=experience',
                    description: 'Describe your responsibilities and achievements'
                })
            }
            if (!exp.location) {
                missing.push({
                    section: 'Experience',
                    item: `${exp.company || `Entry ${index + 1}`} - Location`,
                    priority: 'optional',
                    studioLink: '/dashboard/edit?tab=experience',
                    description: 'Add job location (city, country, or remote)'
                })
            }
            if (!exp.technologies || exp.technologies.length === 0) {
                missing.push({
                    section: 'Experience',
                    item: `${exp.company || `Entry ${index + 1}`} - Technologies Used`,
                    priority: 'recommended',
                    studioLink: '/dashboard/edit?tab=experience',
                    description: 'List technologies and tools you used in this role'
                })
            }
        })
    }

    // Recommended - Portfolio Content
    const projects = portfolioData.projects || []
    if (projects.length < 3) {
        missing.push({
            section: 'Projects',
            item: 'Project Portfolio',
            priority: 'recommended',
            studioLink: '/dashboard/edit?tab=projects',
            description: `Add ${3 - projects.length} more project${projects.length === 2 ? '' : 's'} to showcase your work`
        })
    }

    // Check individual project entries for missing fields
    projects.forEach((project: any, index: number) => {
        if (!project.featuredImage?.asset?.url) {
            missing.push({
                section: 'Projects',
                item: `${project.title || `Project ${index + 1}`} - Featured Image`,
                priority: 'critical',
                studioLink: '/dashboard/edit?tab=projects',
                description: 'Add a featured image to showcase your project visually'
            })
        }
        if (!project.shortDescription || project.shortDescription.length < 50) {
            missing.push({
                section: 'Projects',
                item: `${project.title || `Project ${index + 1}`} - Description`,
                priority: 'recommended',
                studioLink: '/dashboard/edit?tab=projects',
                description: 'Add a detailed description (at least 50 characters) explaining your project'
            })
        }
        if (!project.technologies || project.technologies.length === 0) {
            missing.push({
                section: 'Projects',
                item: `${project.title || `Project ${index + 1}`} - Technologies`,
                priority: 'recommended',
                studioLink: '/dashboard/edit?tab=projects',
                description: 'List the technologies and tools used in this project'
            })
        }
        if (!project.liveUrl && !project.githubUrl) {
            missing.push({
                section: 'Projects',
                item: `${project.title || `Project ${index + 1}`} - Links`,
                priority: 'optional',
                studioLink: '/dashboard/edit?tab=projects',
                description: 'Add live demo URL or GitHub repository link'
            })
        }
    })

    // Optional - Additional Content
    const skills = portfolioData.skills || []
    if (skills.length < 5) {
        missing.push({
            section: 'Skills',
            item: 'Skills & Expertise',
            priority: 'optional',
            studioLink: '/dashboard/edit?tab=skills',
            description: 'Add more skills to highlight your expertise'
        })
    }

    const socialLinks = profile.socialLinks || []
    if (socialLinks.length < 2) {
        missing.push({
            section: 'Profile',
            item: 'Social Links',
            priority: 'optional',
            studioLink: '/dashboard/edit?tab=profile',
            description: 'Add links to your social media profiles (LinkedIn, GitHub, Twitter, etc.)'
        })
    }

    const posts = portfolioData.posts || []
    if (posts.length === 0) {
        missing.push({
            section: 'Blog',
            item: 'Blog Posts',
            priority: 'optional',
            studioLink: '/dashboard/edit?tab=blog',
            description: 'Share your thoughts and expertise through blog posts'
        })
    } else {
        // Check individual blog post entries
        posts.forEach((post: any, index: number) => {
            if (!post.featuredImage?.asset?.url) {
                missing.push({
                    section: 'Blog',
                    item: `${post.title || `Post ${index + 1}`} - Featured Image`,
                    priority: 'optional',
                    studioLink: '/dashboard/edit?tab=blog',
                    description: 'Add a featured image to make your post more engaging'
                })
            }
            if (!post.excerpt) {
                missing.push({
                    section: 'Blog',
                    item: `${post.title || `Post ${index + 1}`} - Excerpt`,
                    priority: 'optional',
                    studioLink: '/dashboard/edit?tab=blog',
                    description: 'Add an excerpt/summary for your blog post'
                })
            }
        })
    }

    if (!profile.location) {
        missing.push({
            section: 'Profile',
            item: 'Location',
            priority: 'optional',
            studioLink: '/dashboard/edit?tab=profile',
            description: 'Add your location (city, country, or "Remote")'
        })
    }

    if (!profile.user?.email) {
        missing.push({
            section: 'Profile',
            item: 'Email Address',
            priority: 'recommended',
            studioLink: '/dashboard/edit?tab=profile',
            description: 'Add your email so visitors can contact you'
        })
    }

    return missing
}

/**
 * Get score color based on level
 */
export function getScoreColor(score: number): string {
    if (score < 50) return 'destructive' // red
    if (score < 70) return 'warning' // yellow/orange
    if (score < 90) return 'primary' // blue/purple
    return 'success' // green
}

/**
 * Get score level text
 */
export function getScoreLevel(score: number): string {
    if (score < 50) return 'Needs Attention'
    if (score < 70) return 'Getting Started'
    if (score < 90) return 'Looking Good'
    return 'Excellent!'
}
