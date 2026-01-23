/**
 * Creative Template - Hero Section
 * 
 * Bold, experimental design with neon cyberpunk aesthetic
 * Vibrant gradients, heavy animations
 */

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { HeroProps } from '@/lib/templates/types'

const socialIcons: Record<string, any> = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
    email: Mail,
}

import { PortfolioAnalyzer } from '@/components/PortfolioAnalyzer'

export function CreativeHero({ name, tagline, bio, avatar, socialLinks, nextSectionId, isOwner, portfolioData }: HeroProps) {
    const scrollToNext = () => {
        if (nextSectionId) {
            document.getElementById(nextSectionId)?.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section className="min-h-screen relative overflow-hidden bg-black text-white flex items-center">
            {/* Animated Neon Background */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-pink-600 via-purple-600 to-cyan-600 opacity-50 animate-pulse" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,0,255,0.3),transparent_50%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(0,255,255,0.3),transparent_50%)]" />
            </div>

            {/* Scanlines Effect */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)'
            }} />

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left - Content, Right - Avatar */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="order-2 lg:order-1"
                        >
                            {/* Glitch Effect Name */}
                            <div className="relative mb-6">
                                <motion.h1
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="text-6xl sm:text-8xl font-black mb-4 relative"
                                >
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500">
                                        {name}
                                    </span>
                                </motion.h1>

                                {/* Neon Glow */}
                                <div className="absolute -inset-2 bg-gradient-to-r from-pink-600 to-cyan-600 opacity-30 blur-2xl" />
                            </div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="space-y-6"
                            >
                                <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400">
                                    {tagline}
                                </p>

                                {bio && (
                                    <p className="text-xl text-slate-300 leading-relaxed">
                                        {bio}
                                    </p>
                                )}

                                {/* Social Links */}
                                {socialLinks && socialLinks.length > 0 && (
                                    <div className="flex gap-4">
                                        {socialLinks.map((link, index) => {
                                            const Icon = socialIcons[link.platform.toLowerCase()] || Mail
                                            return (
                                                <motion.a
                                                    key={index}
                                                    href={link.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    whileHover={{ scale: 1.2, rotate: 5 }}
                                                    className="w-14 h-14 rounded-lg bg-gradient-to-br from-pink-500 to-cyan-500 p-[2px] hover:animate-pulse"
                                                >
                                                    <div className="w-full h-full bg-black rounded-lg flex items-center justify-center">
                                                        <Icon className="w-6 h-6 text-cyan-400" />
                                                    </div>
                                                </motion.a>
                                            )
                                        })}
                                    </div>
                                )}

                                <Button
                                    onClick={scrollToNext}
                                    size="lg"
                                    className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-500 hover:to-cyan-500 text-white px-8 py-6 rounded-lg text-lg font-bold shadow-lg shadow-pink-500/50 border-2 border-pink-400/50"
                                >
                                    <Zap className="mr-2 w-5 h-5" />
                                    Explore Portfolio
                                </Button>
                            </motion.div>
                        </motion.div>

                        {/* Avatar */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="order-1 lg:order-2 flex justify-center"
                        >
                            <div className="relative">
                                {/* Neon Frame */}
                                <motion.div
                                    animate={{
                                        boxShadow: [
                                            '0 0 20px rgb(236, 72, 153)',
                                            '0 0 60px rgb(6, 182, 212)',
                                            '0 0 20px rgb(236, 72, 153)',
                                        ]
                                    }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className="absolute -inset-4 bg-gradient-to-br from-pink-500 to-cyan-500 rounded-2xl opacity-75 blur-xl"
                                />

                                {avatar ? (
                                    <div className="relative w-72 h-72 rounded-2xl overflow-hidden border-4 border-pink-500">
                                        <Image
                                            src={avatar.url}
                                            alt={avatar.alt}
                                            fill
                                            className="object-cover"
                                            priority
                                        />
                                    </div>
                                ) : (
                                    <div className="w-72 h-72 rounded-2xl bg-gradient-to-br from-pink-600 via-purple-600 to-cyan-600 flex items-center justify-center text-9xl font-black border-4 border-pink-500">
                                        {name.charAt(0)}
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Floating Orbs */}
            <motion.div
                animate={{
                    y: [0, -30, 0],
                    x: [0, 20, 0],
                }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-20 right-20 w-40 h-40 rounded-full bg-gradient-to-br from-pink-500/30 to-transparent blur-3xl"
            />
            <div className="absolute bottom-20 left-20 w-60 h-60 rounded-full bg-gradient-to-br from-cyan-500/30 to-transparent blur-3xl"
            />

            {/* Portfolio Analyzer for Owner */}
            {isOwner && portfolioData && (
                <PortfolioAnalyzer portfolioData={portfolioData} />
            )}
        </section>
    )
}
