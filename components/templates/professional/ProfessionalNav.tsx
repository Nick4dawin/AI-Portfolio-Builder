'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { ScoreBadgeWithTooltip } from '@/components/ScoreBadge'
import { PortfolioScore } from '@/lib/portfolio-score'
import { useProfessionalTheme } from './ThemeProvider'
import { Settings } from 'lucide-react'
import { ThemeControls } from './ThemeControls'
import { FoliumLogo } from '@/components/FoliumLogo'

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
    const [showThemeControls, setShowThemeControls] = useState(false)
    const { mode } = useProfessionalTheme()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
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
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${isScrolled || isMobileMenuOpen
                ? 'bg-background/95 backdrop-blur-md shadow-sm border-border/50 py-4'
                : 'bg-transparent border-transparent py-6'
                }`}
        >
            <div className="container mx-auto px-6">
                <div className="flex items-center justify-between">
                    {/* Left: Logo & Score */}
                    <div className="flex items-center gap-6">
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="hover:opacity-80 transition-opacity"
                        >
                            <FoliumLogo variant={mode === 'dark' ? 'white' : 'default'} className="text-xl" />
                        </button>

                        {portfolioScore && isOwner && (
                            <div className="hidden sm:block">
                                <ScoreBadgeWithTooltip
                                    score={portfolioScore.overall}
                                    categories={portfolioScore.categories}
                                    size="sm"
                                    align="left"
                                />
                            </div>
                        )}
                    </div>

                    {/* Right: Navigation & Controls */}
                    <div className="flex items-center gap-6">
                        {/* Desktop Links */}
                        <div className="hidden md:flex items-center gap-8">
                            {sections.map((section) => (
                                <button
                                    key={section}
                                    onClick={() => scrollToSection(section)}
                                    className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative group"
                                >
                                    {section}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
                                </button>
                            ))}
                        </div>

                        {/* Theme Contols Toggle */}
                        <div className="relative">
                            <button
                                onClick={() => setShowThemeControls(!showThemeControls)}
                                className={`p-2 rounded-full transition-all ${showThemeControls ? 'bg-primary text-white rotate-90' : 'bg-secondary/10 text-secondary hover:bg-secondary/20'}`}
                                aria-label="Theme Settings"
                            >
                                <Settings className="w-5 h-5" />
                            </button>

                            {showThemeControls && (
                                <div className="absolute top-full right-0 mt-4 origin-top-right">
                                    <ThemeControls />
                                </div>
                            )}
                        </div>

                        {/* Dashboard Link */}
                        {isOwner && (
                            <a
                                href="/dashboard"
                                className="hidden md:flex text-sm font-medium text-muted-foreground hover:text-foreground transition-colors items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 hover:bg-secondary/20"
                            >
                                ← Dashboard
                            </a>
                        )}



                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 text-foreground"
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
                        className="md:hidden pt-4 pb-6 border-t border-border mt-4"
                    >
                        <div className="flex flex-col space-y-2">
                            {sections.map((section) => (
                                <button
                                    key={section}
                                    onClick={() => scrollToSection(section)}
                                    className="block w-full text-left px-4 py-3 text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all rounded-lg font-medium"
                                >
                                    {section}
                                </button>
                            ))}

                            {isOwner && (
                                <a
                                    href="/dashboard"
                                    className="block w-full text-left px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-secondary/10 transition-all rounded-lg font-medium"
                                >
                                    ← Back to Dashboard
                                </a>
                            )}
                        </div>
                    </motion.div>
                )}
            </div>
        </motion.nav>
    )
}
