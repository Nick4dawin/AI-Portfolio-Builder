import { getUserPortfolio } from '@/lib/sanity'
import { SkillsGrid } from '@/components/SkillsGrid'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Download, Mail, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'

/**
 * About Page
 * 
 * Route: /[username]/about
 * Displays profile information and skills
 */

export default async function AboutPage({ params }: { params: { username: string } }) {
    const { username } = params
    const data = await getUserPortfolio(username)

    if (!data.profile) {
        notFound()
    }

    const profile = data.profile

    return (
        <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto max-w-4xl">
                {/* Header */}
                <div className="mb-16">
                    <h1 className="text-5xl font-bold mb-4">About Me</h1>
                    <p className="text-xl text-muted-foreground">{profile.tagline}</p>
                </div>

                {/* Bio */}
                {profile.bio && (
                    <div className="mb-16">
                        <h2 className="text-3xl font-bold mb-6">Bio</h2>
                        <p className="text-lg leading-relaxed text-muted-foreground whitespace-pre-wrap">
                            {profile.bio}
                        </p>
                    </div>
                )}

                {/* Contact Info */}
                <div className="mb-16 p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-primary/20">
                    <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
                    <div className="space-y-4">
                        {profile.location && (
                            <div className="flex items-center gap-3">
                                <MapPin className="h-5 w-5 text-primary" />
                                <span>{profile.location}</span>
                            </div>
                        )}
                        {profile.user?.email && (
                            <div className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-primary" />
                                <a href={`mailto:${profile.user.email}`} className="hover:text-primary transition-colors">
                                    {profile.user.email}
                                </a>
                            </div>
                        )}
                    </div>

                    {profile.resumeUrl && (
                        <div className="mt-6">
                            <Button asChild size="lg">
                                <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                                    <Download className="mr-2 h-4 w-4" />
                                    Download Resume
                                </a>
                            </Button>
                        </div>
                    )}
                </div>

                {/* Skills */}
                {data.skills && data.skills.length > 0 && (
                    <div>
                        <h2 className="text-3xl font-bold mb-8">Skills & Expertise</h2>
                        <SkillsGrid skills={data.skills} />
                    </div>
                )}
            </div>
        </div>
    )
}
