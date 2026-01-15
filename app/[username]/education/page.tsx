import { getUserPortfolio } from '@/lib/sanity'
import { TimelineItem } from '@/components/TimelineItem'
import { notFound } from 'next/navigation'

/**
 * Education Page
 * 
 * Route: /[username]/education
 * Displays academic timeline
 */

export default async function EducationPage({ params }: { params: { username: string } }) {
    const { username } = params
    const data = await getUserPortfolio(username)

    if (!data.profile) {
        notFound()
    }

    const education = data.education || []

    return (
        <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto max-w-4xl">
                <div className="mb-16">
                    <h1 className="text-5xl font-bold mb-4">Education</h1>
                    <p className="text-xl text-muted-foreground">My academic journey</p>
                </div>

                {education.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground text-lg">No education history added yet.</p>
                    </div>
                ) : (
                    <div className="space-y-12">
                        {education.map((item: any, index: number) => (
                            <TimelineItem
                                key={item._id}
                                title={item.degree}
                                subtitle={item.field}
                                organization={item.institution}
                                startDate={item.startDate}
                                endDate={item.current ? 'Present' : item.endDate}
                                description={item.description}
                                logo={item.logo?.asset ? {
                                    url: item.logo.asset.url,
                                    alt: item.institution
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
