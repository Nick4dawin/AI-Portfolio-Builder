import { getUserPortfolio } from '@/lib/sanity'
import { TimelineItem } from '@/components/TimelineItem'
import { notFound } from 'next/navigation'

/**
 * Experience Page
 * 
 * Route: /[username]/experience
 * Displays work history timeline
 */

export default async function ExperiencePage({ params }: { params: { username: string } }) {
    const { username } = params
    const data = await getUserPortfolio(username)

    if (!data.profile) {
        notFound()
    }

    const experience = data.experience || []

    return (
        <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto max-w-4xl">
                <div className="mb-16">
                    <h1 className="text-5xl font-bold mb-4">Experience</h1>
                    <p className="text-xl text-muted-foreground">My professional journey</p>
                </div>

                {experience.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground text-lg">No work experience added yet.</p>
                    </div>
                ) : (
                    <div className="space-y-12">
                        {experience.map((item: any, index: number) => (
                            <TimelineItem
                                key={item._id}
                                title={item.position}
                                subtitle={item.employmentType}
                                organization={item.company}
                                location={item.location}
                                startDate={item.startDate}
                                endDate={item.current ? 'Present' : item.endDate}
                                description={item.description}
                                technologies={item.technologies}
                                logo={item.companyLogo?.asset ? {
                                    url: item.companyLogo.asset.url,
                                    alt: item.company
                                } : undefined}
                                index={index}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
