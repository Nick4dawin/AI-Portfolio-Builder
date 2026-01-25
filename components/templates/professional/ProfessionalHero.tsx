'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail, Github, Linkedin, Globe, MapPin, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { PortfolioAnalyzer } from '@/components/PortfolioAnalyzer'
import type { HeroProps } from '@/lib/templates/types'

export function ProfessionalHero({ name, tagline, bio, avatar, socialLinks, nextSectionId, isOwner, portfolioData }: HeroProps) {
    const { profile } = portfolioData || { profile: {} }

    const scrollToNext = () => {
        if (nextSectionId) {
            document.getElementById(nextSectionId)?.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section id="hero" className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0 pointer-events-none">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent dark:from-primary/10" />
                <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-secondary/5 to-transparent dark:from-secondary/10" />
            </div>

            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">

                    {/* Text Content */}
                    <div className="flex-1 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6 backdrop-blur-sm border border-primary/10">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                                </span>
                                Available for work
                            </div>

                            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight text-foreground mb-6">
                                Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">{name}</span>
                            </h1>

                            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light">
                                {tagline}
                            </p>

                            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-12">
                                {socialLinks?.map((link: any) => (
                                    <a
                                        key={link.platform}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-3 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:text-primary hover:border-primary dark:hover:border-primary transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
                                        aria-label={link.platform}
                                    >
                                        {link.platform.toLowerCase() === 'github' && <Github className="w-5 h-5" />}
                                        {link.platform.toLowerCase() === 'linkedin' && <Linkedin className="w-5 h-5" />}
                                        {['website', 'portfolio', 'blog'].includes(link.platform.toLowerCase()) && <Globe className="w-5 h-5" />}
                                        {link.platform.toLowerCase() === 'twitter' && <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>}
                                    </a>
                                ))}
                            </div>

                            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                                <Button
                                    size="lg"
                                    className="h-12 px-8 rounded-full text-base bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 transition-all hover:scale-105"
                                    onClick={scrollToNext}
                                >
                                    Contact Me <ArrowRight className="ml-2 w-4 h-4" />
                                </Button>
                                {profile?.resumeUrl && (
                                    <Button variant="outline" size="lg" className="h-12 px-8 rounded-full text-base border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all" asChild>
                                        <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                                            Download Resume <Download className="ml-2 w-4 h-4" />
                                        </a>
                                    </Button>
                                )}
                            </div>
                        </motion.div>

                        {/* Stats / Info */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.3 }}
                            className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-wrap justify-center lg:justify-start gap-8 lg:gap-16"
                        >
                            {profile?.location && (
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <MapPin className="w-5 h-5 text-secondary" />
                                    <span>{profile.location}</span>
                                </div>
                            )}
                            {profile?.email && (
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Mail className="w-5 h-5 text-secondary" />
                                    <span>{profile.email}</span>
                                </div>
                            )}
                        </motion.div>
                    </div>

                    {/* Image / Visual */}
                    <div className="flex-1 relative max-w-lg lg:max-w-none w-full">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="relative aspect-square md:aspect-[4/5] lg:aspect-square rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-2xl"
                        >
                            {avatar ? (
                                <Image
                                    src={avatar.url}
                                    alt={avatar.alt}
                                    fill
                                    className="object-cover object-top"
                                    priority
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10 text-primary/20">
                                    <span className="text-9xl font-bold">{name?.charAt(0)}</span>
                                </div>
                            )}

                            {/* Decorative Frame */}
                            <div className="absolute inset-0 border-[12px] border-white/50 dark:border-white/5 rounded-3xl pointer-events-none" />
                        </motion.div>

                        {/* Floating Experience Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 20, x: -20 }}
                            animate={{ opacity: 1, y: 0, x: 0 }}
                            transition={{ delay: 0.6 }}
                            className="absolute -bottom-8 -left-8 md:bottom-12 md:-left-12 p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 max-w-xs hidden md:block backdrop-blur-xl"
                        >
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                                    <CodeIcon />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">Experience</p>
                                    <p className="text-xl font-bold text-foreground">
                                        {portfolioData?.experience?.length || 0}+ Years
                                    </p>
                                </div>
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                                Specializing in building scalable, modern web applications.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
            >
                <motion.button
                    onClick={scrollToNext}
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                    <span className="text-xs font-medium tracking-widest uppercase opacity-70">Scroll</span>
                    <ChevronDown className="w-5 h-5" />
                </motion.button>
            </motion.div>

            {/* Portfolio Analyzer for Owner */}
            {isOwner && portfolioData && (
                <PortfolioAnalyzer portfolioData={portfolioData} />
            )}
        </section>
    )
}

function CodeIcon() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
    )
}
