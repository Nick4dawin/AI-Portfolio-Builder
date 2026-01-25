/**
 * Template System Types
 * 
 * Defines interfaces for the portfolio template system
 */

import type { PortfolioScore } from '../portfolio-score'

export interface HeroProps {
    name: string
    tagline: string
    bio?: string
    avatar?: {
        url: string
        alt: string
    }
    socialLinks?: Array<{
        platform: string
        url: string
    }>
    nextSectionId?: string
    isOwner?: boolean
    portfolioData?: any
}

export interface AboutProps {
    bio: string
    location?: string
    email?: string
}

export interface ProjectProps {
    title: string
    slug: string
    shortDescription: string
    fullDescription?: string
    featuredImage?: {
        url: string
        alt: string
    }
    technologies?: string[]
    liveUrl?: string
    githubUrl?: string
    featured?: boolean
    category?: string
    index: number
    imageGenerationStatus?: 'idle' | 'generating' | 'completed' | 'failed' | 'pending'
}

export interface ProjectsProps {
    projects: ProjectProps[]
    featured?: boolean
}

export interface ExperienceProps {
    company: string
    position: string
    location?: string
    employmentType?: string
    startDate: string
    endDate?: string
    current?: boolean
    description?: string
    technologies?: string[]
    companyLogo?: {
        url: string
        alt: string
    }
    index: number
}

export interface EducationProps {
    institution: string
    degree: string
    field?: string
    startDate: string
    endDate?: string
    current?: boolean
    description?: string
    logo?: {
        url: string
        alt: string
    }
    index: number
}

export interface SkillProps {
    name: string
    category: string
    proficiency?: string
    icon?: string
    yearsOfExperience?: number
}

export interface SkillsProps {
    skills: SkillProps[]
}

export interface BlogPostProps {
    title: string
    slug: string
    excerpt?: string
    featuredImage?: {
        url: string
        alt: string
    }
    category?: string
    publishedAt?: string
    readTime?: number
    tags?: string[]
    index: number
}

export interface BlogProps {
    posts: BlogPostProps[]
}

export interface NavProps {
    username: string
    sections?: string[]
    portfolioScore?: PortfolioScore
    isOwner?: boolean
    portfolioData?: any
}

/**
 * Template Component Interface
 */
export interface TemplateComponents {
    Nav: React.ComponentType<NavProps>
    Hero: React.ComponentType<HeroProps>
    About: React.ComponentType<AboutProps>
    Projects: React.ComponentType<ProjectsProps>
    Experience: React.ComponentType<{ experiences: ExperienceProps[] }>
    Education: React.ComponentType<{ education: EducationProps[] }>
    Skills: React.ComponentType<SkillsProps>
    Blog: React.ComponentType<BlogProps>
}

/**
 * Template Metadata
 */
export interface TemplateMetadata {
    id: string
    name: string
    description: string
    thumbnail: string
    category: 'creative' | 'minimal' | 'neon' | 'professional' | 'modern'
    preview: string
    colors: {
        primary: string
        secondary: string
        accent: string
        background: string
    }
    features: string[]
}

/**
 * Complete Template Definition
 */
export interface Template {
    metadata: TemplateMetadata
    components: TemplateComponents
}
