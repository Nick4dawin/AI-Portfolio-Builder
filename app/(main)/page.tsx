'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowRight, Users, Download, Sparkles, FileText, Layout, Eye, CheckCircle, HelpCircle } from 'lucide-react'
import { HeroCTA } from '@/components/HeroCTA'
import { FoliumLogo } from '@/components/FoliumLogo'
import { motion } from 'framer-motion'
import { TiltCard } from '@/components/ui/TiltCard'
import { CountingNumber } from '@/components/ui/CountingNumber'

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
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-purple-600/20 to-blue-600/20 animate-gradient-xy" />
                <div className="absolute inset-0 bg-[url('/assets/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />

                {/* Floating Blobs */}
                <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob" />
                <div className="absolute top-40 -left-20 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-blob animation-delay-2000" />
                <div className="absolute -bottom-32 left-1/2 w-80 h-80 bg-pink-500/30 rounded-full blur-3xl animate-blob animation-delay-4000" />

                {/* Content */}
                <div className="container relative z-10 px-4 sm:px-6 lg:px-8 pt-32 pb-20">
                    <div className="max-w-5xl mx-auto text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 px-4 py-2 bg-background/50 backdrop-blur-md border rounded-full mb-8 shadow-sm"
                        >
                            <Sparkles className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium text-foreground/80">
                                The Future of Portfolio Building
                            </span>
                        </motion.div>


                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex justify-center mb-10"
                        >
                            <div className="relative">
                                <FoliumLogo className="text-6xl md:text-8xl" variant="gradient" />
                                <div className="absolute -inset-8 bg-gradient-to-r from-indigo-500 to-purple-600 opacity-20 blur-xl rounded-full -z-10" />
                            </div>
                        </motion.div>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="text-xl sm:text-2xl md:text-3xl text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed"
                        >
                            The intelligent portfolio builder for developers and creatives. <br className="hidden md:block" />
                            <span className="text-foreground font-medium">Powered by AI, built for you.</span>
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.6 }}
                        >
                            <HeroCTA />
                        </motion.div>

                        {/* Feature Grid */}
                        <motion.div
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            variants={{
                                hidden: { opacity: 0 },
                                show: {
                                    opacity: 1,
                                    transition: {
                                        staggerChildren: 0.1
                                    }
                                }
                            }}
                            className="grid md:grid-cols-3 gap-8 mt-20"
                        >
                            {[
                                {
                                    icon: Users,
                                    title: "Multi-Tenant",
                                    desc: "Create unlimited portfolios, each with their own unique URL"
                                },
                                {
                                    icon: FileText,
                                    title: "ATS Intelligence",
                                    desc: "Analyze resumes against job descriptions to increase interview chances"
                                },
                                {
                                    icon: Layout,
                                    title: "Multiple Templates",
                                    desc: "Choose from an evergrowing array of template designs for your site"
                                },
                                {
                                    icon: Eye,
                                    title: "Real-time Preview",
                                    desc: "See your changes instantly as you edit your portfolio content"
                                },
                                {
                                    icon: Sparkles,
                                    title: "Smart AI Writing",
                                    desc: "Get AI-powered suggestions to enhance your descriptions and bio"
                                },
                                {
                                    icon: Download,
                                    title: "Full Export",
                                    desc: "Export complete standalone websites with all assets included"
                                }
                            ].map((feature, index) => (
                                <TiltCard key={index} className="h-full">
                                    <motion.div
                                        variants={{
                                            hidden: { opacity: 0, y: 20 },
                                            show: { opacity: 1, y: 0 }
                                        }}
                                        className="h-full p-6 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-primary/20 hover:border-primary/40 transition-colors"
                                    >
                                        <feature.icon className="h-12 w-12 text-primary mb-4" />
                                        <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                        <p className="text-muted-foreground">
                                            {feature.desc}
                                        </p>
                                    </motion.div>
                                </TiltCard>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="py-20 bg-muted/50 border-y"
            >
                <div className="container px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2 flex justify-center items-center">
                                <CountingNumber value={1000} suffix="+" />
                            </div>
                            <div className="text-muted-foreground">Portfolios Created</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2 flex justify-center items-center">
                                <CountingNumber value={50} suffix="+" />
                            </div>
                            <div className="text-muted-foreground">Templates</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2 flex justify-center items-center">
                                <CountingNumber value={100} suffix="%" />
                            </div>
                            <div className="text-muted-foreground">Free Export</div>
                        </div>
                        <div>
                            <div className="text-4xl font-bold text-primary mb-2 flex justify-center items-center">
                                24/7
                            </div>
                            <div className="text-muted-foreground">AI Availability</div>
                        </div>
                    </div>
                </div>
            </motion.section>

            {/* How It Works */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
                <div className="container mx-auto max-w-4xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-bold mb-4">How It Works</h2>
                        <p className="text-xl text-muted-foreground mb-12">
                            Build your portfolio in 3 simple steps
                        </p>
                    </motion.div>

                    <div className="space-y-8 text-left">
                        {[
                            { step: 1, title: "Create Your Account", desc: "Add a new portfolio user in Sanity Studio with your unique username" },
                            { step: 2, title: "Build Your Portfolio", desc: "Add your education, experience, projects, blog posts, and skills through the CMS" },
                            { step: 3, title: "Share or Export", desc: "Access your portfolio at /your-username or export it as a standalone website" }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2 }}
                                className="flex gap-6"
                            >
                                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg shadow-lg shadow-primary/20">
                                    {item.step}
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                                    <p className="text-muted-foreground">
                                        {item.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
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
                        {/* Creative Template (ID: professional) */}
                        <TiltCard>
                            <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                                <div className="aspect-video bg-gray-100 relative group overflow-hidden">
                                    <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                        <Button variant="secondary" asChild>
                                            <Link href="/preview/professional">Preview</Link>
                                        </Button>
                                    </div>
                                    <div className="w-full h-full bg-gradient-to-br from-pink-100 to-cyan-100 flex items-center justify-center text-pink-500 font-bold text-xl">
                                        Creative
                                    </div>
                                </div>
                                <CardHeader>
                                    <CardTitle>Creative</CardTitle>
                                    <CardDescription>Bold and experimental design perfect for portfolios that need to stand out.</CardDescription>
                                </CardHeader>
                            </Card>
                        </TiltCard>

                        {/* Neon Template (ID: creative) */}
                        <TiltCard>
                            <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                                <div className="aspect-video bg-gray-100 relative group overflow-hidden">
                                    <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                        <Button variant="secondary" asChild>
                                            <Link href="/preview/creative">Preview</Link>
                                        </Button>
                                    </div>
                                    <div className="w-full h-full bg-zinc-950 flex items-center justify-center text-green-400 font-bold text-xl border-2 border-green-500/20">
                                        Neon
                                    </div>
                                </div>
                                <CardHeader>
                                    <CardTitle>Neon</CardTitle>
                                    <CardDescription>High-contrast cyberpunk aesthetic with glowing elements.</CardDescription>
                                </CardHeader>
                            </Card>
                        </TiltCard>

                        {/* Minimal Template (ID: modern) */}
                        <TiltCard>
                            <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                                <div className="aspect-video bg-gray-100 relative group overflow-hidden">
                                    <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                        <Button variant="secondary" asChild>
                                            <Link href="/preview/modern">Preview</Link>
                                        </Button>
                                    </div>
                                    <div className="w-full h-full bg-gradient-to-br from-slate-50 to-slate-200 flex items-center justify-center text-slate-600 font-bold text-xl">
                                        Minimal
                                    </div>
                                </div>
                                <CardHeader>
                                    <CardTitle>Minimal</CardTitle>
                                    <CardDescription>Clean, simple, and distraction-free design that puts your content first.</CardDescription>
                                </CardHeader>
                            </Card>
                        </TiltCard>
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

