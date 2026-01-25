'use client'

import { CreditBadge } from '@/components/CreditBadge'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import { FoliumLogo } from '@/components/FoliumLogo'
import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

export function DashboardNav() {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            const isScrolled = window.scrollY > 10
            if (isScrolled !== scrolled) {
                setScrolled(isScrolled)
            }
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        handleScroll() // Initial check

        return () => window.removeEventListener('scroll', handleScroll)
    }, [scrolled])

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
                scrolled
                    ? "bg-background/60 backdrop-blur-xl border-border/40 shadow-sm"
                    : "bg-transparent border-transparent"
            )}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <Link href="/dashboard">
                        <FoliumLogo className="text-xl" />
                    </Link>
                    <div className="flex items-center gap-4">
                        <CreditBadge />
                        <UserButton afterSignOutUrl="/" />
                    </div>
                </div>
            </div>
        </nav>
    )
}
