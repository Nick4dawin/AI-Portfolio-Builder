'use client'

import { FoliumLogo } from './FoliumLogo'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from './ui/button'
import { useAuth, UserButton } from '@clerk/nextjs'
import { ScoreBadgeWithTooltip } from './ScoreBadge'
import { calculatePortfolioScore } from '@/lib/portfolio-score'
import { CreditBadge } from './CreditBadge'

export interface NavigationProps {
    username?: string
    name?: string
    portfolioData?: any // For calculating score on portfolio pages
}

export function Navigation({ username, name, portfolioData }: NavigationProps) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('')
    const pathname = usePathname()
    const { isSignedIn } = useAuth()

    // Calculate portfolio score if data is available
    const score = portfolioData ? calculatePortfolioScore(portfolioData) : null

    // Track active section when on portfolio homepage
    const isPortfolioHome = username && pathname === `/${username}`

    const [scrolled, setScrolled] = useState(false)

    // Handle scroll effect for navbar styling
    useEffect(() => {
        const handleScrollStyle = () => {
            const isScrolled = window.scrollY > 10
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled)
            }
        }

        window.addEventListener('scroll', handleScrollStyle, { passive: true })
        handleScrollStyle() // Initial check

        return () => window.removeEventListener('scroll', handleScrollStyle)
    }, [scrolled])

    // Detect active section based on scroll position
    useEffect(() => {
        // ... existing active section logic ...
        if (!isPortfolioHome) return

        const handleScroll = () => {
            // ... existing code ...
            const sections = ['featured', 'about', 'education', 'experience', 'projects', 'blog']
            const scrollPosition = window.scrollY + 100 // offset for navbar

            for (const sectionId of sections) {
                const element = document.getElementById(sectionId)
                if (element) {
                    const { offsetTop, offsetHeight } = element
                    if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                        setActiveSection(`#${sectionId}`)
                        return
                    }
                }
            }

            // Default to home if at top
            if (scrollPosition < 100) {
                setActiveSection('')
            }
        }

        window.addEventListener('scroll', handleScroll)
        handleScroll() // Initial check

        return () => window.removeEventListener('scroll', handleScroll)
    })


    // Base path for navigation
    const basePath = username ? `/${username}` : ''

    // Navigation items - use hash links on portfolio home, regular routes elsewhere
    const navItems = [
        { name: 'Home', href: basePath || '/' },
        { name: 'About', href: isPortfolioHome ? '#about' : `${basePath}/about` },
        { name: 'Education', href: isPortfolioHome ? '#education' : `${basePath}/education` },
        { name: 'Experience', href: isPortfolioHome ? '#experience' : `${basePath}/experience` },
        { name: 'Projects', href: isPortfolioHome ? '#projects' : `${basePath}/projects` },
        { name: 'Blog', href: isPortfolioHome ? '#blog' : `${basePath}/blog` },
    ]


    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${scrolled
                ? 'bg-background/60 backdrop-blur-xl border-border/40 shadow-sm'
                : 'bg-transparent border-transparent'
                }`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">

                    {/* Logo / Brand */}
                    <Link href={basePath || '/'} className="flex items-center gap-2 hover:opacity-90 transition-opacity">
                        <FoliumLogo className="text-xl" />
                        {name || username ? (
                            <span className="font-bold text-xl">{name ? `| ${name}'s Portfolio` : `| ${username}`}</span>
                        ) : null}
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-8">
                        {/* Portfolio navigation items - only show on portfolio pages */}
                        {username && navItems.map((item) => {
                            const isActive = isPortfolioHome
                                ? (item.href.startsWith('#') ? activeSection === item.href : item.name === 'Home' && !activeSection)
                                : pathname === item.href

                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`text-sm font-medium transition-colors hover:text-primary ${isActive ? 'text-primary' : 'text-muted-foreground'
                                        }`}
                                >
                                    {item.name}
                                </Link>
                            )
                        })}

                        {/* Score Badge (only on portfolio pages) */}
                        {username && score && (
                            <ScoreBadgeWithTooltip
                                score={score.overall}
                                categories={score.categories}
                                size="sm"
                            />
                        )}

                        {/* Auth Buttons (only show on main site, not on portfolio pages) */}
                        {!username && (
                            <>
                                {isSignedIn ? (
                                    <>
                                        <CreditBadge />
                                        <Button asChild variant="ghost" size="sm">
                                            <Link href="/dashboard">Dashboard</Link>
                                        </Button>
                                        <UserButton afterSignOutUrl="/" />
                                    </>
                                ) : (
                                    <>
                                        <Button asChild variant="ghost" size="sm">
                                            <Link href="/sign-in">Sign In</Link>
                                        </Button>
                                        <Button asChild variant="default" size="sm">
                                            <Link href="/sign-up">Get Started</Link>
                                        </Button>
                                    </>
                                )}
                            </>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        className="md:hidden p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? (
                            <X className="h-6 w-6" />
                        ) : (
                            <Menu className="h-6 w-6" />
                        )}
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 space-y-2">
                        {/* Portfolio navigation items - only show on portfolio pages */}
                        {username && navItems.map((item) => {
                            const isActive = isPortfolioHome
                                ? (item.href.startsWith('#') ? activeSection === item.href : item.name === 'Home' && !activeSection)
                                : pathname === item.href

                            return (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'
                                        }`}
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            )
                        })}
                        {!username && (
                            <>
                                {isSignedIn ? (
                                    <Link
                                        href="/dashboard"
                                        className="block px-4 py-3 hover:bg-accent rounded-lg transition-colors"
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href="/sign-in"
                                            className="block px-4 py-3 hover:bg-accent rounded-lg transition-colors"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Sign In
                                        </Link>
                                        <Link
                                            href="/sign-up"
                                            className="block px-4 py-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg transition-colors"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Get Started
                                        </Link>
                                    </>
                                )}
                            </>
                        )}
                    </div>
                )}
            </div>
        </nav>
    )
}
