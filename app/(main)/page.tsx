import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Users, Download, Sparkles, FileText, Layout, Eye, CheckCircle, HelpCircle } from 'lucide-react'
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
                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-primary/20 hover:border-primary/40 transition-colors">
                                <Users className="h-12 w-12 text-primary mb-4" />
                                <h3 className="text-xl font-bold mb-2">Multi-Tenant</h3>
                                <p className="text-muted-foreground">
                                    Create unlimited portfolios, each with their own unique URL
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-primary/20 hover:border-primary/40 transition-colors">
                                <FileText className="h-12 w-12 text-primary mb-4" />
                                <h3 className="text-xl font-bold mb-2">ATS Intelligence</h3>
                                <p className="text-muted-foreground">
                                    Analyze resumes against job descriptions to increase interview chances
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-primary/20 hover:border-primary/40 transition-colors">
                                <Layout className="h-12 w-12 text-primary mb-4" />
                                <h3 className="text-xl font-bold mb-2">Multiple Templates</h3>
                                <p className="text-muted-foreground">
                                    Choose from an evergrowing array of template designs for your site
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-primary/20 hover:border-primary/40 transition-colors">
                                <Eye className="h-12 w-12 text-primary mb-4" />
                                <h3 className="text-xl font-bold mb-2">Real-time Preview</h3>
                                <p className="text-muted-foreground">
                                    See your changes instantly as you edit your portfolio content
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-primary/20 hover:border-primary/40 transition-colors">
                                <Sparkles className="h-12 w-12 text-primary mb-4" />
                                <h3 className="text-xl font-bold mb-2">Smart AI Writing</h3>
                                <p className="text-muted-foreground">
                                    Get AI-powered suggestions to enhance your descriptions and bio
                                </p>
                            </div>

                            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-primary/20 hover:border-primary/40 transition-colors">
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

            {/* Stats Section */}
            <section className="py-20 bg-muted/50 border-y">
                <div className="container px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2">1,000+</div>
                            <div className="text-muted-foreground">Portfolios Created</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2">50+</div>
                            <div className="text-muted-foreground">Templates</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2">100%</div>
                            <div className="text-muted-foreground">Free Export</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                            <div className="text-muted-foreground">AI Availability</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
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

            {/* Templates Gallery */}
            <section className="py-20 bg-muted/30">
                <div className="container px-4">
                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <h2 className="text-3xl font-bold mb-4">Stunning Templates</h2>
                        <p className="text-muted-foreground text-lg">
                            Choose from a variety of professionally designed templates to showcase your work.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Professional Template */}
                        <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="aspect-video bg-gray-100 relative group overflow-hidden">
                                <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="secondary" asChild>
                                        <Link href="/preview/professional">Preview</Link>
                                    </Button>
                                </div>
                                {/* Placeholder for template preview */}
                                <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-400">
                                    Professional
                                </div>
                            </div>
                            <CardHeader>
                                <CardTitle>Professional</CardTitle>
                                <CardDescription>Clean and corporate, perfect for executives.</CardDescription>
                            </CardHeader>
                        </Card>

                        {/* Creative Template */}
                        <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="aspect-video bg-gray-100 relative group overflow-hidden">
                                <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="secondary" asChild>
                                        <Link href="/preview/creative">Preview</Link>
                                    </Button>
                                </div>
                                <div className="w-full h-full bg-gradient-to-br from-purple-100 to-pink-200 flex items-center justify-center text-purple-400">
                                    Creative
                                </div>
                            </div>
                            <CardHeader>
                                <CardTitle>Creative</CardTitle>
                                <CardDescription>Bold colors and typography for artists.</CardDescription>
                            </CardHeader>
                        </Card>

                        {/* Modern Template */}
                        <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="aspect-video bg-gray-100 relative group overflow-hidden">
                                <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="secondary" asChild>
                                        <Link href="/preview/modern">Preview</Link>
                                    </Button>
                                </div>
                                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-cyan-200 flex items-center justify-center text-blue-400">
                                    Modern
                                </div>
                            </div>
                            <CardHeader>
                                <CardTitle>Modern</CardTitle>
                                <CardDescription>Sleek and minimal, focused on content.</CardDescription>
                            </CardHeader>
                        </Card>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 bg-background">
                <div className="container max-w-3xl px-4">
                    <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        <div className="border rounded-lg p-6">
                            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                                <HelpCircle className="h-5 w-5 text-primary" />
                                Is Folium really free?
                            </h3>
                            <p className="text-muted-foreground ml-7">
                                Yes! You can build and export your portfolio typically for free. We offer premium features for advanced hosting needs.
                            </p>
                        </div>
                        <div className="border rounded-lg p-6">
                            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                                <HelpCircle className="h-5 w-5 text-primary" />
                                Can I use my own domain?
                            </h3>
                            <p className="text-muted-foreground ml-7">
                                Absolutely. Once you export your site, you can host it anywhere (Vercel, Netlify, GitHub Pages) and attach your custom domain.
                            </p>
                        </div>
                        <div className="border rounded-lg p-6">
                            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                                <HelpCircle className="h-5 w-5 text-primary" />
                                Do I need to know how to code?
                            </h3>
                            <p className="text-muted-foreground ml-7">
                                Not at all. Our portfolio builder is designed to be no-code friendly. Just fill in your details and we handle the rest.
                            </p>
                        </div>
                        <div className="border rounded-lg p-6">
                            <h3 className="font-semibold text-lg flex items-center gap-2 mb-2">
                                <HelpCircle className="h-5 w-5 text-primary" />
                                Can I switch templates later?
                            </h3>
                            <p className="text-muted-foreground ml-7">
                                Yes, you can switch between templates instantly without losing any of your data.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Bottom CTA */}
            <section className="py-20 bg-primary text-primary-foreground">
                <div className="container text-center px-4">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to Build Your Portfolio?</h2>
                    <p className="text-xl opacity-90 mb-10 max-w-2xl mx-auto">
                        Join thousands of developers and creatives who are showcasing their work with Folium.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button size="lg" variant="secondary" className="text-primary font-bold px-8 h-14 text-lg" asChild>
                            <Link href="/sign-up">
                                Get Started Now
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    )
}

