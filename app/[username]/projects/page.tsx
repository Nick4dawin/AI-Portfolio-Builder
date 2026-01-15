import { getUserPortfolio } from '@/lib/sanity'
import { ProjectCard } from '@/components/ProjectCard'
import { notFound } from 'next/navigation'

/**
 * Projects Page
 * 
 * Route: /[username]/projects
 * Displays all user projects
 */

export default async function ProjectsPage({ params }: { params: { username: string } }) {
    const { username } = params
    const data = await getUserPortfolio(username)

    if (!data.profile) {
        notFound()
    }

    const projects = data.projects || []

    return (
        <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto">
                <div className="mb-16">
                    <h1 className="text-5xl font-bold mb-4">Projects</h1>
                    <p className="text-xl text-muted-foreground">
                        {projects.length} project{projects.length !== 1 ? 's' : ''} and counting
                    </p>
                </div>

                {projects.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground text-lg">No projects added yet.</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {projects.map((project: any, index: number) => (
                            <ProjectCard
                                key={project._id}
                                title={project.title}
                                slug={project.slug?.current || ''}
                                shortDescription={project.shortDescription}
                                featuredImage={project.featuredImage?.asset ? {
                                    url: project.featuredImage.asset.url,
                                    alt: project.title
                                } : { url: '', alt: project.title }}
                                technologies={project.technologies || []}
                                category={project.category}
                                liveUrl={project.liveUrl}
                                githubUrl={project.githubUrl}
                                featured={project.featured}
                                index={index}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
