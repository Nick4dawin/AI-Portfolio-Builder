/**
 * Creative Template - Navigation Header
 * Cyberpunk neon aesthetic with pink/cyan gradients
 */

'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

import { ScoreBadgeWithTooltip } from '@/components/ScoreBadge'
import { PortfolioScore } from '@/lib/portfolio-score'

interface CreativeNavProps {
    username: string
    sections?: string[]
    portfolioScore?: PortfolioScore
    isOwner?: boolean
    portfolioData?: any
}

export function CreativeNav({ username, sections = ['About', 'Projects', 'Experience', 'Education', 'Skills', 'Blog'], portfolioScore, isOwner, portfolioData }: CreativeNavProps) {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToSection = (section: string) => {
        const element = document.getElementById(section.toLowerCase())
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
            setIsMobileMenuOpen(false)
        }
    }

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? 'bg-black/95 backdrop-blur-lg border-b-2 border-pink-500/50'
                : 'bg-black/50 backdrop-blur-sm'
                }`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-4">
                        {/* Logo */}
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="text-xl font-black bg-gradient-to-r from-pink-500 to-cyan-500 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
                        >
                            {username}'s Portfolio
                        </button>

                        {/* Score Badge */}
                        {portfolioScore && isOwner && (
                            <ScoreBadgeWithTooltip
                                score={portfolioScore.overall}
                                categories={portfolioScore.categories}
                                size="sm"
                                align="left"
                            />
                        )}
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        {sections.map((section) => (
                            <button
                                key={section}
                                onClick={() => scrollToSection(section)}
                                className="relative px-4 py-2 text-cyan-300 font-bold hover:text-pink-400 transition-colors group"
                            >
                                {section}
                                <span className="absolute inset-0 border-2 border-transparent group-hover:border-pink-500/50 rounded-lg transition-all" />
                            </button>
                        ))}
                        {isOwner && (
                            <a
                                href="/dashboard"
                                className="px-4 py-2 text-cyan-300 font-bold hover:text-pink-400 transition-colors flex items-center gap-1"
                            >
                                ← Dashboard
                            </a>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-cyan-300 p-2 border-2 border-pink-500/50 rounded-lg hover:border-cyan-500 transition-colors"
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden py-4 border-t-2 border-pink-500/50"
                    >
                        {sections.map((section) => (
                            <button
                                key={section}
                                onClick={() => scrollToSection(section)}
                                className="block w-full text-left px-4 py-3 text-cyan-300 font-bold hover:text-pink-400 hover:bg-pink-500/10 transition-all border-l-4 border-transparent hover:border-pink-500"
                            >
                                {section}
                            </button>
                        ))}
                    </motion.div>
                )}
            </div>
        </motion.nav>
    )
}
