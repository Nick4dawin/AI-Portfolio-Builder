
import { getTemplate } from '@/lib/templates/registry'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'

// Force dynamic rendering
export const dynamic = 'force-dynamic'

interface Props {
    params: Promise<{ template: string }>
}

/**
 * Template Preview Page
 * 
 * Renders a template with mock data to showcase its design
 */
export default async function TemplatePreview({ params }: Props) {
    const { template: templateId } = await params
    const template = getTemplate(templateId)

    if (!template) {
        notFound()
    }

    const { components } = template

    // Mock Data for Preview
    const mockProfile = {
        fullName: "Alex Dev",
        tagline: "Full Stack Developer & UI Designer",
        bio: "I build accessible, pixel-perfect, and performant web experiences. Passionate about React, Next.js, and modern UI design.",
        location: "San Francisco, CA",
        email: "alex@example.com",
        socialLinks: [
            { platform: 'github', url: 'https://github.com' },
            { platform: 'linkedin', url: 'https://linkedin.com' },
            { platform: 'twitter', url: 'https://twitter.com' }
        ]
    }

    const mockProjects = [
        {
            title: "E-Commerce Dashboard",
            slug: "ecommerce-dashboard",
            shortDescription: "A modern dashboard for managing online stores with real-time analytics.",
            fullDescription: "Built with Next.js and Tailwind CSS, this dashboard provides comprehensive analytics for e-commerce store owners.",
            technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Recharts"],
            featured: true,
            category: "Web App",
            liveUrl: "https://example.com",
            githubUrl: "https://github.com",
            index: 0
        },
        {
            title: "AI Task Manager",
            slug: "ai-task-manager",
            shortDescription: "Smart task management app that uses AI to prioritize your daily work.",
            fullDescription: "Leverages OpenAI API to analyze task importance and suggest optimal schedules.",
            technologies: ["React", "Node.js", "OpenAI API", "MongoDB"],
            featured: true,
            category: "AI",
            liveUrl: "https://example.com",
            githubUrl: "https://github.com",
            index: 1
        },
        {
            title: "Travel Blog Platform",
            slug: "travel-blog",
            shortDescription: "A content management system designed specifically for travel bloggers.",
            technologies: ["Vue.js", "Firebase", "Google Maps API"],
            featured: false,
            category: "CMS",
            index: 2
        }
    ]

    const mockExperience = [
        {
            company: "TechStart Inc.",
            position: "Senior Frontend Engineer",
            startDate: "2023-01",
            current: true,
            description: "Leading the frontend team in building a new SaaS product. Improved performance by 40%.",
            technologies: ["React", "GraphQL", "AWS"],
            location: "Remote",
            index: 0
        },
        {
            company: "Creative Agency",
            position: "Web Developer",
            startDate: "2021-03",
            endDate: "2022-12",
            description: "Developed award-winning websites for various clients using modern web technologies.",
            technologies: ["JavaScript", "SCSS", "GSAP"],
            location: "New York, NY",
            index: 1
        }
    ]

    const mockEducation = [
        {
            institution: "University of Technology",
            degree: "BS in Computer Science",
            startDate: "2017-09",
            endDate: "2021-05",
            description: "Graduated with honors. Focused on Software Engineering and HCI.",
            index: 0
        }
    ]

    const mockSkills = [
        { name: "React", category: "Frontend", proficiency: "Expert" },
        { name: "TypeScript", category: "Languages", proficiency: "Expert" },
        { name: "Node.js", category: "Backend", proficiency: "Advanced" },
        { name: "UI/UX Design", category: "Design", proficiency: "Advanced" },
        { name: "PostgreSQL", category: "Database", proficiency: "Intermediate" }
    ]

    const mockPosts = [
        {
            title: "Getting Started with Next.js 14",
            slug: "getting-started-nextjs-14",
            excerpt: "A comprehensive guide to the new features in Next.js 14 including Server Actions.",
            publishedAt: "2024-03-15",
            readTime: 5,
            category: "Tutorial",
            tags: ["Next.js", "React"],
            index: 0
        },
        {
            title: "The Future of Web Development",
            slug: "future-web-development",
            excerpt: "Exploring the trends that will shape the web development landscape in 2025.",
            publishedAt: "2024-02-20",
            readTime: 8,
            category: "Opinion",
            tags: ["Web", "Trends"],
            index: 1
        }
    ]

    // Props Preparation
    const navProps = {
        username: mockProfile.fullName,
        portfolioScore: {
            overall: 95,
            categories: [
                { name: 'Profile Basics', score: 5, maxScore: 5, weight: 25, missing: [] },
                { name: 'Professional History', score: 4, maxScore: 4, weight: 25, missing: [] },
                { name: 'Portfolio Content', score: 6, maxScore: 6, weight: 30, missing: [] },
                { name: 'Additional Content', score: 5, maxScore: 5, weight: 20, missing: [] }
            ],
            level: 'excellent' as const
        },
        isOwner: false
    }

    const heroProps = {
        name: mockProfile.fullName,
        tagline: mockProfile.tagline,
        bio: mockProfile.bio,
        socialLinks: mockProfile.socialLinks,
        nextSectionId: 'about',
        isOwner: false
    }

    const aboutProps = {
        bio: mockProfile.bio,
        location: mockProfile.location,
        email: mockProfile.email
    }

    const projectsProps = {
        projects: mockProjects,
        featured: false
    }

    const experiencesProps = {
        experiences: mockExperience
    }

    const educationProps = {
        education: mockEducation
    }

    const skillsProps = {
        skills: mockSkills
    }

    const blogProps = {
        posts: mockPosts
    }

    const content = (
        <main className="min-h-screen relative">
            {/* Preview Banner */}
            <div className="fixed bottom-4 right-4 z-50 flex gap-2">
                <Button asChild variant="default" className="shadow-lg">
                    <Link href="/">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Home
                    </Link>
                </Button>
            </div>

            {/* Template Components */}
            <components.Nav {...navProps} />
            <components.Hero {...heroProps} />
            <components.About {...aboutProps} />
            <components.Projects {...projectsProps} />
            <components.Experience {...experiencesProps} />
            <components.Education {...educationProps} />
            <components.Skills {...skillsProps} />
            <components.Blog {...blogProps} />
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
