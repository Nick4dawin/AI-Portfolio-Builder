import { getUserPortfolio, getUserByClerkId } from '@/lib/portfolio-data'
import { getTemplate } from '@/lib/templates/registry'
import dynamicImport from 'next/dynamic'
import { notFound } from 'next/navigation'
import { calculatePortfolioScore } from '@/lib/portfolio-score'
import { auth } from '@clerk/nextjs/server'
import { generateTagline } from '@/lib/ai/gemini'

// Force dynamic rendering to always get fresh data
export const dynamic = 'force-dynamic'
export const dynamicParams = true
export const revalidate = 0

// Dynamically import client component
const PortfolioAnalyzer = dynamicImport(
    () => import('@/components/PortfolioAnalyzer').then(mod => ({ default: mod.PortfolioAnalyzer })),
    { ssr: false }
)

interface Props {
    params: Promise<{ username: string }>
}

/**
 * User Portfolio Page
 * 
 * Dynamically renders portfolio using selected template
 */
export default async function UserPortfolio({ params }: Props) {
    const { username } = await params
    const portfolioData = await getUserPortfolio(username)

    if (!portfolioData || !portfolioData.profile) {
        notFound()
    }

    const profile = portfolioData.profile
    const user = portfolioData.user

    // Get selected template (default to professional if not set)
    const templateId = profile.selectedTemplate || 'professional'
    const template = getTemplate(templateId)

    if (!template) {
        return <div className="min-h-screen flex items-center justify-center">
            <p>Error: Template not found. Please contact support.</p>
        </div>
    }

    const { components } = template

    // Calculate portfolio score
    const portfolioScore = calculatePortfolioScore(portfolioData)

    // Generate tagline from bio if not already set
    let tagline = profile.tagline || ''
    if (!tagline && profile.bio) {
        try {
            tagline = await generateTagline(profile.bio)
        } catch (error) {
            console.error('Error generating tagline:', error)
            tagline = profile.bio.substring(0, 100) + (profile.bio.length > 100 ? '...' : '')
        }
    }

    // Prepare props for each section
    const initialHeroProps = {
        name: profile.fullName || profile.user?.displayName || user?.displayName || username,
        tagline,
        bio: profile.bio || '',
        avatar: profile.avatar?.asset?.url ? {
            url: profile.avatar.asset.url,
            alt: `${profile.fullName || profile.user?.displayName || username} avatar`
        } : undefined,
        socialLinks: profile.socialLinks?.map((link: any) => ({
            platform: link.platform,
            url: link.url
        })) || [],
        nextSectionId: 'about'
    }

    const aboutProps = {
        bio: profile.bio || '',
        location: profile.location,
        email: profile.email,
    }

    const projectsProps = {
        projects: (portfolioData.projects || []).map((project: any, index: number) => ({
            title: project.title,
            slug: project.slug.current,
            shortDescription: project.shortDescription || '',
            fullDescription: project.description || '',
            featuredImage: project.featuredImage?.asset?.url ? {
                url: project.featuredImage.asset.url,
                alt: project.featuredImage.alt || project.title
            } : undefined,
            technologies: project.technologies || [],
            liveUrl: project.liveUrl,
            githubUrl: project.githubUrl,
            featured: project.featured || false,
            category: project.category,
            index
        })),
        featured: false
    }

    const experiencesProps = {
        experiences: (portfolioData.experience || []).map((exp: any, index: number) => ({
            company: exp.company,
            position: exp.position,
            location: exp.location,
            employmentType: exp.employmentType,
            startDate: exp.startDate,
            endDate: exp.endDate,
            current: exp.current || false,
            description: exp.description,
            technologies: exp.technologies || [],
            companyLogo: exp.companyLogo?.asset?.url ? {
                url: exp.companyLogo.asset.url,
                alt: `${exp.company} logo`
            } : undefined,
            index
        }))
    }

    const educationProps = {
        education: (portfolioData.education || []).map((edu: any, index: number) => ({
            institution: edu.institution,
            degree: edu.degree,
            field: edu.field,
            startDate: edu.startDate,
            endDate: edu.endDate,
            current: edu.current || false,
            description: edu.description,
            logo: edu.logo?.asset?.url ? {
                url: edu.logo.asset.url,
                alt: `${edu.institution} logo`
            } : undefined,
            index
        }))
    }

    const skillsProps = {
        skills: (portfolioData.skills || []).map((skill: any) => ({
            name: skill.name,
            category: skill.category,
            proficiency: skill.proficiency,
            icon: skill.icon,
            yearsOfExperience: skill.yearsOfExperience
        }))
    }

    const blogProps = {
        posts: (portfolioData.posts || []).map((post: any, index: number) => ({
            title: post.title,
            slug: post.slug.current,
            excerpt: post.excerpt,
            featuredImage: post.featuredImage?.asset?.url ? {
                url: post.featuredImage.asset.url,
                alt: post.featuredImage.alt || post.title
            } : undefined,
            category: post.category,
            publishedAt: post.publishedAt,
            readTime: post.readTime,
            tags: post.tags || [],
            index
        }))
    }

    // Check if current viewer is the owner
    let isOwner = false
    try {
        const currentUser = await auth()
        if (currentUser.userId) {
            // Get user to check clerkUserId match
            // We need to fetch the full user from DB if not available in portfolioData.user
            // But portfolioData.user is shaped as { displayName, username, email } in getUserPortfolio
            // Let's rely on checking the DB user associated with this username
            const dbUser = await getUserByClerkId(currentUser.userId)
            if (dbUser && dbUser.username.current === username) {
                isOwner = true
            }
        }
    } catch (e) {
        console.error('Error checking ownership:', e)
    }

    const navProps = {
        username: profile.fullName || profile.user?.displayName || user?.displayName || username,
        portfolioScore: portfolioScore,
        isOwner,
        portfolioData
    }

    const heroProps = {
        name: profile.fullName || profile.user?.displayName || user?.displayName || username,
        tagline,
        bio: profile.bio || '',
        avatar: profile.avatar?.asset?.url ? {
            url: profile.avatar.asset.url,
            alt: `${profile.fullName || profile.user?.displayName || username} avatar`
        } : undefined,
        socialLinks: profile.socialLinks?.map((link: any) => ({
            platform: link.platform,
            url: link.url
        })) || [],
        nextSectionId: 'about',
        isOwner,
        portfolioData
    }

    const content = (
        <main className="min-h-screen">
            {/* Render template components */}
            <components.Nav {...navProps} />
            <components.Hero {...heroProps} />
            <components.About {...aboutProps} />
            <components.Projects {...projectsProps} />
            <components.Experience {...experiencesProps} />
            <components.Education {...educationProps} />
            <components.Skills {...skillsProps} />
            <components.Blog {...blogProps} />

            {/* Portfolio Analyzer removed for public view */}
        </main>
    )

    if (templateId === 'professional') {
        const { ProfessionalThemeProvider } = await import('@/components/templates/professional/ThemeProvider')
        return (
            <ProfessionalThemeProvider>
                {content}
            </ProfessionalThemeProvider>
        )
    }

    return content
}
