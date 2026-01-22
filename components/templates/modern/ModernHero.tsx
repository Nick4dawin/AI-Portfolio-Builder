/**
 * Modern Template - Hero Section
 * Minimalist design with large typography and specific grid layout
 */

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import type { HeroProps } from '@/lib/templates/types'

export function ModernHero({ name, tagline, bio, avatar, nextSectionId }: HeroProps) {
    const scrollToNext = () => {
        if (nextSectionId) {
            const element = document.getElementById(nextSectionId) || document.getElementById('experience')
            element?.scrollIntoView({ behavior: 'smooth' })
        }
    }

    return (
        <section className="min-h-screen relative bg-modern-tertiary text-modern-primary overflow-hidden pt-24 pb-12 flex flex-col justify-between">

            <div className="container mx-auto px-4 md:px-8 h-full flex-1 flex flex-col justify-center">
                <div className="flex flex-col lg:flex-row h-full">

                    {/* Left Vertical Text */}
                    <div className="hidden lg:flex flex-col justify-start w-24 pt-20">
                        <span className="text-sm text-modern-secondary uppercase tracking-wider font-medium transform -rotate-180" style={{ writingMode: 'vertical-rl' }}>
                            {tagline || 'Product Designer'}
                        </span>
                    </div>

                    {/* Main Content Area */}
                    <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                        {/* Center: Stats & Text */}
                        <div className="lg:col-span-7 flex flex-col gap-16">
                            {/* Stats */}
                            <div className="flex gap-16">
                                <div>
                                    <h3 className="text-3xl font-medium text-modern-primary">+200</h3>
                                    <p className="text-xs text-modern-secondary mt-1">Project completed</p>
                                </div>
                                <div>
                                    <h3 className="text-3xl font-medium text-modern-primary">+50</h3>
                                    <p className="text-xs text-modern-secondary mt-1">Startup raised</p>
                                </div>
                            </div>

                            {/* Hero Text */}
                            <div className="relative">
                                <motion.h1
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ duration: 0.8 }}
                                    className="text-[12rem] leading-[0.8] font-normal tracking-tight -ml-2"
                                >
                                    Hello
                                </motion.h1>
                                <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 0.5, duration: 0.8 }}
                                    className="text-lg text-modern-primary mt-6 pl-2"
                                >
                                    — It's <span className="font-medium">{name}</span> {bio?.split('.')[0] || 'a design wizard'}
                                </motion.p>
                            </div>
                        </div>

                        {/* Right: Image */}
                        <div className="lg:col-span-5 relative h-[600px] w-full bg-gray-200 lg:mt-0 mt-8 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 ease-in-out">
                            {/* Book Call Floating Link (Desktop) */}
                            <div className="absolute top-0 right-0 z-10 p-6 hidden lg:block">
                                <a href="#contact" className="flex items-center gap-2 text-sm font-medium border-b border-modern-primary pb-0.5 hover:opacity-70 transition-opacity">
                                    Book A Call <ArrowUpRight className="w-4 h-4" />
                                </a>
                            </div>

                            {avatar ? (
                                <Image
                                    src={avatar.url}
                                    alt={avatar.alt}
                                    fill
                                    className="object-cover object-center"
                                    priority
                                />
                            ) : (
                                <div className="w-full h-full bg-neutral-200 flex items-center justify-center text-neutral-400">
                                    No Image
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom: Scroll Down */}
            <div className="container mx-auto px-4 md:px-8 mt-12">
                <button
                    onClick={scrollToNext}
                    className="flex flex-col gap-2 items-start text-sm font-medium text-modern-secondary hover:text-modern-primary transition-colors group pl-24"
                >
                    <span className="transform -rotate-90 origin-bottom-left translate-x-2">2026</span>
                    Scroll down <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
                </button>
            </div>
        </section>
    )
}
