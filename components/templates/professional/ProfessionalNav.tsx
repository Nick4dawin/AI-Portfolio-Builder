/**
 * Professional Template - Navigation Header
 * Clean, minimal design with yellow accents
 */

'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'

import { ScoreBadgeWithTooltip } from '@/components/ScoreBadge'
import { PortfolioScore } from '@/lib/portfolio-score'
// ... (imports)

interface ProfessionalNavProps {
    username: string
    sections?: string[]
    portfolioScore?: PortfolioScore
    isOwner?: boolean
    portfolioData?: any
}

export function ProfessionalNav({ username, sections = ['About', 'Projects', 'Experience', 'Education', 'Skills', 'Blog'], portfolioScore, isOwner, portfolioData }: ProfessionalNavProps) {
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
            // ... (props)
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? 'bg-white/95 backdrop-blur-sm shadow-md border-b-2 border-yellow-400'
                : 'bg-white/80 backdrop-blur-sm'
                }`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-6">
                        {/* Logo */}
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="text-xl font-serif font-bold text-slate-900 hover:text-yellow-600 transition-colors"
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

                    {/* ... (rest of nav) */}

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {sections.map((section) => (
                            <button
                                key={section}
                                onClick={() => scrollToSection(section)}
                                className="text-slate-700 hover:text-yellow-600 transition-colors font-medium relative group"
                            >
                                {section}
                                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-yellow-400 group-hover:w-full transition-all duration-300" />
                            </button>
                        ))}
                        {isOwner && (
                            <a
                                href="/dashboard"
                                className="text-slate-700 hover:text-yellow-600 transition-colors font-medium flex items-center gap-1"
                            >
                                ← Dashboard
                            </a>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="md:hidden text-slate-900 p-2"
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
                        className="md:hidden py-4 border-t-2 border-yellow-400"
                    >
                        {sections.map((section) => (
                            <button
                                key={section}
                                onClick={() => scrollToSection(section)}
                                className="block w-full text-left px-4 py-3 text-slate-700 hover:text-yellow-600 hover:bg-slate-50 transition-all font-medium"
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
