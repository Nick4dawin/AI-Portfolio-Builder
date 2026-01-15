'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

/**
 * Hero Section Component
 * 
 * A stunning, conversion-optimized hero section with:
 * - Animated headline entrance
 * - Primary and secondary CTAs
 * - Optional background image with gradient overlay
 * - Fully responsive design
 * - Accessibility-first approach
 * 
 * @param props - Hero section data from Payload CMS
 */
export interface HeroSectionProps {
    headline: string
    subheadline: string
    primaryCTA: {
        text: string
        link: string
    }
    secondaryCTA?: {
        text?: string
        link?: string
    }
    backgroundImage?: {
        url: string
        alt: string
    }
    theme?: 'gradient' | 'dark' | 'light'
}

export function HeroSection({
    headline,
    subheadline,
    primaryCTA,
    secondaryCTA,
    backgroundImage,
    theme = 'gradient',
}: HeroSectionProps) {
    // Theme-based styling
    const themeClasses = {
        gradient: 'bg-gradient-to-br from-violet-600 via-purple-600 to-blue-600 text-white',
        dark: 'bg-gray-900 text-white',
        light: 'bg-gray-50 text-gray-900',
    }

    return (
        <section className={`relative min-h-[600px] lg:min-h-[700px] flex items-center overflow-hidden ${themeClasses[theme]}`}>
            {/* Background Image with Overlay */}
            {backgroundImage && (
                <div className="absolute inset-0 z-0">
                    <Image
                        src={backgroundImage.url}
                        alt={backgroundImage.alt}
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/50" />
                </div>
            )}

            {/* Content */}
            <div className="container relative z-10 px-4 py-16 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-4xl text-center">
                    {/* Animated Headline */}
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
                    >
                        {headline}
                    </motion.h1>

                    {/* Animated Subheadline */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                        className="mt-6 text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed"
                    >
                        {subheadline}
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
                        className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center"
                    >
                        <Button
                            asChild
                            size="lg"
                            className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                        >
                            <a href={primaryCTA.link}>{primaryCTA.text}</a>
                        </Button>

                        {secondaryCTA?.text && secondaryCTA?.link && (
                            <Button
                                asChild
                                size="lg"
                                variant="outline"
                                className="border-2 border-white text-white hover:bg-white hover:text-purple-600 px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105"
                            >
                                <a href={secondaryCTA.link}>{secondaryCTA.text}</a>
                            </Button>
                        )}
                    </motion.div>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent z-10" />
        </section>
    )
}
