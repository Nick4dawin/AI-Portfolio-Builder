/**
 * Professional Template - Hero Section
 * 
 * Clean, corporate design with sidebar layout
 * Navy, white, and gold color scheme
 */

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, MapPin, Download, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { HeroProps } from '@/lib/templates/types'

const socialIcons: Record<string, any> = {
    github: Github,
    linkedin: Linkedin,
    twitter: Twitter,
    email: Mail,
}

import { PortfolioAnalyzer } from '@/components/PortfolioAnalyzer'

export function ProfessionalHero({ name, tagline, bio, avatar, socialLinks, nextSectionId, isOwner, portfolioData }: HeroProps) {
    const scrollToNext = () => {
        if (nextSectionId) {
            document.getElementById(nextSectionId)?.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 text-white relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }} />
            </div>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full min-h-screen flex items-center relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
                    {/* Left Side - Profile Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex justify-center lg:justify-end"
                    >
                        <div className="relative">
                            {/* Gold accent border */}
                            <div className="absolute -inset-4 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg opacity-20 blur-xl" />

                            {avatar ? (
                                <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-lg overflow-hidden border-4 border-yellow-500 shadow-2xl">
                                    <Image
                                        src={avatar.url}
                                        alt={avatar.alt}
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                </div>
                            ) : (
                                <div className="w-64 h-64 sm:w-80 sm:h-80 rounded-lg bg-gradient-to-br from-blue-600 to-blue-800 border-4 border-yellow-500 shadow-2xl flex items-center justify-center">
                                    <span className="text-8xl font-bold text-yellow-400">
                                        {name.charAt(0)}
                                    </span>
                                </div>
                            )}
                        </div>
                    </motion.div>

                    {/* Right Side - Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <div>
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="text-5xl sm:text-6xl font-serif font-bold mb-4"
                            >
                                {name}
                            </motion.h1>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-yellow-600 mb-6"
                            />

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="text-2xl text-yellow-400 font-medium mb-4"
                            >
                                {tagline}
                            </motion.p>

                            {bio && (
                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.6 }}
                                    className="text-lg text-slate-300 leading-relaxed max-w-xl"
                                >
                                    {bio}
                                </motion.p>
                            )}
                        </div>

                        {/* Social Links */}
                        {socialLinks && socialLinks.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                                className="flex gap-4"
                            >
                                {socialLinks.map((link, index) => {
                                    const Icon = socialIcons[link.platform.toLowerCase()] || Mail
                                    return (
                                        <a
                                            key={index}
                                            href={link.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-12 h-12 rounded-lg bg-white/10 hover:bg-yellow-500 border border-white/20 hover:border-yellow-500 flex items-center justify-center transition-all duration-300 hover:scale-110"
                                        >
                                            <Icon className="w-5 h-5" />
                                        </a>
                                    )
                                })}
                            </motion.div>
                        )}

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 }}
                            className="flex flex-wrap gap-4"
                        >
                            <Button
                                size="lg"
                                className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-semibold"
                                onClick={scrollToNext}
                            >
                                View My Work
                                <ChevronDown className="ml-2 w-4 h-4" />
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="border-2 border-yellow-500 text-yellow-400 hover:bg-yellow-500/10"
                                asChild
                            >
                                <a href="#contact">
                                    <Mail className="mr-2 w-4 h-4" />
                                    Get In Touch
                                </a>
                            </Button>
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
                <motion.button
                    onClick={scrollToNext}
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                    className="flex flex-col items-center gap-2 text-yellow-400 hover:text-yellow-300 transition-colors"
                >
                    <span className="text-sm font-medium">Scroll Down</span>
                    <ChevronDown className="w-6 h-6" />
                </motion.button>
            </motion.div>

            {/* Portfolio Analyzer for Owner */}
            {isOwner && portfolioData && (
                <PortfolioAnalyzer portfolioData={portfolioData} />
            )}
        </section>
    )
}
