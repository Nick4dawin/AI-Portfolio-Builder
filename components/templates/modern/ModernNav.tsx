/**
 * Modern Template - Navigation Header
 * Minimalist design with clean typography
 */

'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Moon, Sun, ArrowUpRight, Menu, X } from 'lucide-react'
import { FoliumLogo } from '@/components/FoliumLogo'
import { useSimpleTheme } from './useSimpleTheme'
import { ScoreBadgeWithTooltip } from '@/components/ScoreBadge'

interface ModernNavProps {
    username?: string
    sections?: string[]
    portfolioScore?: {
        overall: number
        categories: any
    }
    isOwner?: boolean
    portfolioData?: any
}

export function ModernNav({ username, sections, portfolioScore, isOwner, portfolioData }: ModernNavProps) {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const { isDark, toggleTheme, mounted } = useSimpleTheme()

    // ... (rest of availableSections logic is fine, keeping it consistent)

    // Dynamically determine which sections exist
    const availableSections: string[] = []
    if (portfolioData?.profile?.bio) availableSections.push('About')
    if (portfolioData?.projects?.length > 0) availableSections.push('Projects')
    if (portfolioData?.experience?.length > 0) availableSections.push('Experience')
    if (portfolioData?.education?.length > 0) availableSections.push('Education')
    if (portfolioData?.skills?.length > 0) availableSections.push('Skills')
    if (portfolioData?.posts?.length > 0) availableSections.push('Blog')

    const displaySections = sections || availableSections

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20 || isMobileMenuOpen)
        }
        window.addEventListener('scroll', handleScroll)
        handleScroll()
        return () => window.removeEventListener('scroll', handleScroll)
    }, [isMobileMenuOpen])

    const scrollToSection = (section: string) => {
        const sectionIdMap: Record<string, string> = {
            'About': 'about',
            'Projects': 'projects',
            'Experience': 'experience',
            'Education': 'education',
            'Skills': 'skills',
            'Blog': 'blog'
        }
        const id = sectionIdMap[section] || section.toLowerCase().replace(/\s+/g, '-')
        const element = document.getElementById(id)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
            setIsMobileMenuOpen(false)
        }
    }

    // Add dark mode styles to body when active
    useEffect(() => {
        if (isDark) {
            document.body.classList.add('bg-black', 'text-white')
            document.body.classList.remove('bg-white', 'text-slate-900')
        } else {
            document.body.classList.remove('bg-black', 'text-white')
            document.body.classList.add('bg-white', 'text-slate-900')
        }
    }, [isDark])

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-6 px-4 md:px-12 ${isScrolled ? `backdrop-blur-md shadow-sm py-4 ${isDark ? 'bg-black/80' : 'bg-white/80'}` : 'bg-transparent'
                }`}
        >
            <div className="max-w-[1920px] mx-auto flex items-center justify-between">
                {/* Left Side: Logo & Nav Links */}
                <div className="flex items-center gap-12">
                    <div className="flex items-center gap-4">
                        <FoliumLogo variant={isDark ? 'white' : 'default'} />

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
                    <div className="hidden md:flex items-center gap-8">
                        {displaySections.map((section) => (
                            <button
                                key={section}
                                onClick={() => scrollToSection(section)}
                                className={`text-sm font-medium transition-colors ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-600 hover:text-black'
                                    }`}
                            >
                                {section}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Side: CTA & Theme Toggle */}
                <div className="hidden md:flex items-center gap-4">
                    {/* Theme Toggle */}
                    {mounted && (
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-full transition-colors ${isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                }`}
                        >
                            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                        </button>
                    )}

                    {isOwner && (
                        <a
                            href="/dashboard"
                            className={`text-sm font-medium transition-colors flex items-center gap-1 ${isDark ? 'text-gray-400 hover:text-white' : 'text-slate-600 hover:text-black'
                                }`}
                        >
                            ← Back to Dashboard
                        </a>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <div className="flex items-center gap-4 md:hidden">
                    {mounted && (
                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-full transition-colors ${isDark ? 'bg-white/10 text-white' : 'bg-slate-100 text-slate-700'
                                }`}
                        >
                            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                        </button>
                    )}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className={`p-2 ${isDark ? 'text-white' : 'text-black'}`}
                    >
                        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className={`md:hidden absolute top-full left-0 right-0 border-t shadow-lg ${isDark ? 'bg-[#111] border-gray-800' : 'bg-white border-gray-100'}`}
                >
                    <div className="flex flex-col p-4">
                        {displaySections.map((section) => (
                            <button
                                key={section}
                                onClick={() => scrollToSection(section)}
                                className={`text-left px-4 py-3 rounded-lg transition-all ${isDark ? 'text-gray-400 hover:text-white hover:bg-white/5' : 'text-modern-secondary hover:text-modern-primary hover:bg-gray-50'}`}
                            >
                                {section}
                            </button>
                        ))}
                        <a
                            href="/dashboard/ats-analysis"
                            className={`text-left px-4 py-3 font-medium flex items-center gap-2 ${isDark ? 'text-white' : 'text-modern-primary'}`}
                        >
                            Analyze Portfolio <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>
            )}
        </motion.nav>
    )
}
