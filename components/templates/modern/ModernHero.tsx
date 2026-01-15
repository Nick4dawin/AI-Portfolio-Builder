/**
 * Modern Template - Hero Section
 * 
 * Contemporary design with glassmorphism and gradient backgrounds
 * Purple, teal, dark theme
 */

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, ArrowDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { HeroProps } from '@/lib/templates/types'

const socialIcons: Record<string, any> = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
    email: Mail,
}

export function ModernHero({ name, tagline, bio, avatar, socialLinks, nextSectionId }: HeroProps) {
    const scrollToNext = () => {
        if (nextSectionId) {
            document.getElementById(nextSectionId)?.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section className="min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white flex items-center">
            {/* Animated Gradient Background */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-teal-500/20 to-purple-500/20 animate-gradient" />
                <div className="absolute inset-0 backdrop-blur-3xl" />
            </div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: `linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)`,
                backgroundSize: '50px 50px'
            }} />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-5xl mx-auto text-center">
                    {/* Avatar */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-8 flex justify-center"
                    >
                        {avatar ? (
                            <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-purple-500/50 shadow-2xl shadow-purple-500/50">
                                <Image
                                    src={avatar.url}
                                    alt={avatar.alt}
                                    fill
                                    className="object-cover"
                                    priority
                                />
                            </div>
                        ) : (
                            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-teal-500 flex items-center justify-center text-5xl font-bold border-4 border-purple-500/50 shadow-2xl shadow-purple-500/50">
                                {name.charAt(0)}
                            </div>
                        )}
                    </motion.div>

                    {/* Name */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="text-6xl sm:text-7xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-teal-400 to-purple-400 bg-clip-text text-transparent"
                    >
                        {name}
                    </motion.h1>

                    {/* Tagline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="text-2xl sm:text-3xl text-teal-300 mb-6 font-light"
                    >
                        {tagline}
                    </motion.p>

                    {/* Bio */}
                    {bio && (
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.6 }}
                            className="text-lg text-slate-300 max-w-2xl mx-auto mb-8 leading-relaxed"
                        >
                            {bio}
                        </motion.p>
                    )}

                    {/* Social Links */}
                    {socialLinks && socialLinks.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8, duration: 0.6 }}
                            className="flex justify-center gap-4 mb-8"
                        >
                            {socialLinks.map((link, index) => {
                                const Icon = socialIcons[link.platform.toLowerCase()] || Mail
                                return (
                                    <a
                                        key={index}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-purple-500/30 hover:border-teal-500 hover:bg-white/20 flex items-center justify-center transition-all duration-300 hover:scale-110"
                                    >
                                        <Icon className="w-5 h-5" />
                                    </a>
                                )
                            })}
                        </motion.div>
                    )}

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.6 }}
                    >
                        <Button
                            onClick={scrollToNext}
                            size="lg"
                            className="bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-500 hover:to-teal-500 text-white px-8 py-6 rounded-full text-lg font-semibold shadow-lg shadow-purple-500/50"
                        >
                            Explore My Work
                            <ArrowDown className="ml-2 w-5 h-5" />
                        </Button>
                    </motion.div>
                </div>
            </div>

            {/* Floating Shapes */}
            <div className="absolute inset-0 pointer-events-none">
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 5, 0]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/4 left-10 w-20 h-20 rounded-full bg-gradient-to-br from-purple-500/20 to-teal-500/20 blur-xl"
                />
                <motion.div
                    animate={{
                        y: [0, 20, 0],
                        rotate: [0, -5, 0]
                    }}
                    transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute bottom-1/4 right-10 w-32 h-32 rounded-full bg-gradient-to-br from-teal-500/20 to-purple-500/20 blur-xl"
                />
            </div>
        </section>
    )
}
