'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react'
import Image from 'next/image'

/**
 * Hero Component
 * 
 * Modern hero section with animated gradient background
 * Displays profile name, tagline, and social links
 */
export interface HeroProps {
    name: string
    tagline: string
    bio?: string
    avatar?: {
        url: string
        alt: string
    }
    socialLinks?: Array<{
        platform: string
        url: string
    }>
    nextSectionId?: string
}

const getSocialIcon = (platform: string) => {
    const icons: Record<string, any> = {
        github: Github,
        linkedin: Linkedin,
        twitter: Mail,
        email: Mail,
    }
    return icons[platform.toLowerCase()] || Mail
}

export function Hero({ name, tagline, bio, avatar, socialLinks, nextSectionId }: HeroProps) {
    return (
        <section className="relative min-h-[90vh] flex items-center overflow-hidden">
            {/* Animated gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-purple-600/20 to-blue-600/20" />
            <div className="absolute inset-0 bg-grid-pattern opacity-5" />

            {/* Content */}
            <div className="container relative z-10 px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-6"
                        >
                            <span className="text-sm font-medium text-primary">
                                👋 Welcome to my portfolio
                            </span>
                        </motion.div>

                        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text">
                            {name}
                        </h1>

                        <p className="text-2xl sm:text-3xl text-muted-foreground mb-6">
                            {tagline}
                        </p>

                        {bio && (
                            <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
                                {bio}
                            </p>
                        )}

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4 mb-8">
                            <Button size="lg" className="group">
                                View Projects
                                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button size="lg" variant="outline">
                                <Download className="mr-2 h-4 w-4" />
                                Download Resume
                            </Button>
                        </div>

                        {/* Social Links */}
                        {socialLinks && socialLinks.length > 0 && (
                            <div className="flex gap-4">
                                {socialLinks.map((link, index) => {
                                    const Icon = getSocialIcon(link.platform)
                                    return (
                                        <motion.a
                                            key={index}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                                            className="p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors"
                                        >
                                            <Icon className="h-5 w-5" />
                                        </motion.a>
                                    )
                                })}
                            </div>
                        )}
                    </motion.div>

                    {/* Avatar */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative w-full aspect-square max-w-md mx-auto">
                            {/* Glowing backdrop */}
                            <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-blue-600 rounded-full blur-3xl opacity-20 animate-pulse" />

                            {/* Avatar container */}
                            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/20 backdrop-blur-sm bg-gradient-to-br from-purple-500/10 to-blue-500/10">
                                {avatar ? (
                                    <Image
                                        src={avatar.url}
                                        alt={avatar.alt}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-9xl font-bold text-primary/20">
                                        {name.charAt(0)}
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 cursor-pointer"
            >
                {nextSectionId ? (
                    <a href={`#${nextSectionId}`} aria-label="Scroll to next section">
                        <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
                            <motion.div
                                animate={{ y: [0, 12, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                                className="w-1 h-2 bg-primary rounded-full"
                            />
                        </div>
                    </a>
                ) : (
                    <div className="w-6 h-10 rounded-full border-2 border-primary/30 flex items-start justify-center p-2">
                        <motion.div
                            animate={{ y: [0, 12, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="w-1 h-2 bg-primary rounded-full"
                        />
                    </div>
                )}
            </motion.div>
        </section>
    )
}
