/**
 * Modern Template - Navigation Header
 * Minimalist design with clean typography
 */

'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

import { ScoreBadgeWithTooltip } from '@/components/ScoreBadge'
import { PortfolioScore } from '@/lib/portfolio-score'

interface ModernNavProps {
    username: string
    sections?: string[]
    portfolioScore?: PortfolioScore
}

export function ModernNav({ username, sections = ['About Me', 'Portfolio', 'Services', 'Blog'], portfolioScore }: ModernNavProps) {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToSection = (section: string) => {
        const id = section.toLowerCase().replace(' ', '-')
        const element = document.getElementById(id) || document.getElementById(section.toLowerCase())
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' })
            setIsMobileMenuOpen(false)
        }
    }

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 py-6 px-4 md:px-12 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent'
                }`}
        >
            <div className="max-w-[1920px] mx-auto flex items-center justify-between">
                {/* Left Side: Logo & Nav Links */}
                <div className="flex items-center gap-12">
                    <div className="flex items-center gap-4">
                        {/* Logo Placeholder - Fox Icon from design or Initials */}
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="text-2xl font-bold text-modern-primary"
                        >

                            <span className="sr-only">Home</span>
                            {/* Abstract Fox/Logo Icon representation */}
                            <Image
                                src="/assets/Folium_Logo_Icon.svg"
                                alt="Folium Logo"
                                width={32}
                                height={32}
                                className="w-8 h-8 object-contain"
                            />
                        </button>

                        {/* Score Badge */}
                        {portfolioScore && (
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
                        {sections.map((section) => (
                            <button
                                key={section}
                                onClick={() => scrollToSection(section)}
                                className="text-sm font-medium text-modern-secondary hover:text-modern-primary transition-colors"
                            >
                                {section}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right Side: CTA */}
                <div className="hidden md:flex items-center">
                    <a
                        href="mailto:hello@example.com"
                        className="text-sm font-medium text-modern-primary hover:opacity-70 transition-opacity flex items-center gap-1 underline decoration-1 underline-offset-4"
                    >
                        Book A Call <ArrowUpRight className="w-4 h-4" />
                    </a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="md:hidden text-modern-primary p-2"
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
                    className="md:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-lg"
                >
                    <div className="flex flex-col p-4">
                        {sections.map((section) => (
                            <button
                                key={section}
                                onClick={() => scrollToSection(section)}
                                className="text-left px-4 py-3 text-modern-secondary hover:text-modern-primary hover:bg-gray-50 rounded-lg transition-all"
                            >
                                {section}
                            </button>
                        ))}
                        <a
                            href="mailto:hello@example.com"
                            className="text-left px-4 py-3 text-modern-primary font-medium flex items-center gap-2"
                        >
                            Book A Call <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </motion.div>
            )}
        </motion.nav>
    )
}
