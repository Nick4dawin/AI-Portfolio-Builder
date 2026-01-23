import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { ArrowRight, Users, Download, Sparkles } from 'lucide-react'
import { HeroCTA } from '@/components/HeroCTA'

/**
 * Landing Page
 * 
 * Main entry point for the Portfolio Builder SaaS
 */

export default function HomePage() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative min-h-[90vh] flex items-center overflow-hidden">
                {/* Animated gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-purple-600/20 to-blue-600/20" />
                <div className="absolute inset-0 bg-grid-pattern opacity-5" />

                {/* Content */}
                <div className="container relative z-10 px-4 sm:px-6 lg:px-8 py-20">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-8">
                            <Sparkles className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium text-primary">
                                The Future of Portfolio Building
                            </span>
                        </div>


                        <div className="flex justify-center mb-10">
                            <Image
                                src="/assets/Folium_Logo_Full.svg"
                                alt="Folium Logo"
                                width={160}
                                height={60}
                                className="h-40 w-auto object-contain"
                                priority
                            />
                        </div>

                        {/* Text removed as it's now in the logo */}

                        <p className="text-xl sm:text-2xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                            The intelligent portfolio builder for developers and creatives.
                            Powered by AI, built for you.
                        </p>

                        {/* CTA Buttons */}
                        <HeroCTA />

                        {/* Feature Grid */}
                        <div className="grid md:grid-cols-3 gap-8 mt-20">
                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-primary/20">
                                <Users className="h-12 w-12 text-primary mb-4" />
                                <h3 className="text-xl font-bold mb-2">Multi-Tenant</h3>
                                <p className="text-muted-foreground">
                                    Create unlimited portfolios, each with their own unique URL
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-primary/20">
                                <Sparkles className="h-12 w-12 text-primary mb-4" />
                                <h3 className="text-xl font-bold mb-2">Powered by Sanity</h3>
                                <p className="text-muted-foreground">
                                    Manage all content through the powerful Sanity CMS Studio
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-primary/20">
                                <Download className="h-12 w-12 text-primary mb-4" />
                                <h3 className="text-xl font-bold mb-2">Full Export</h3>
                                <p className="text-muted-foreground">
                                    Export complete standalone websites with all assets included
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Example Section (Optional) */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
                <div className="container mx-auto max-w-4xl text-center">
                    <h2 className="text-4xl font-bold mb-4">How It Works</h2>
                    <p className="text-xl text-muted-foreground mb-12">
                        Build your portfolio in 3 simple steps
                    </p>

                    <div className="space-y-8 text-left">
                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                                1
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold mb-2">Create Your Account</h3>
                                <p className="text-muted-foreground">
                                    Add a new portfolio user in Sanity Studio with your unique username
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                                2
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold mb-2">Build Your Portfolio</h3>
                                <p className="text-muted-foreground">
                                    Add your education, experience, projects, blog posts, and skills through the CMS
                                </p>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
                                3
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold mb-2">Share or Export</h3>
                                <p className="text-muted-foreground">
                                    Access your portfolio at /your-username or export it as a standalone website
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
