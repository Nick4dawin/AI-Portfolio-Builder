'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

/**
 * Call-to-Action Section Component
 * 
 * Conversion-focused CTA section with:
 * - Bold, action-oriented design
 * - Primary and optional secondary CTAs
 * - Multiple theme variations
 * - Subtle animations
 * - High visual impact
 * 
 * @param props - CTA section data from Payload CMS
 */
export interface CTASectionProps {
    headline: string
    description?: string
    buttonText: string
    buttonLink: string
    secondaryButtonText?: string
    secondaryButtonLink?: string
    theme?: 'primary' | 'dark' | 'light'
}

export function CTASection({
    headline,
    description,
    buttonText,
    buttonLink,
    secondaryButtonText,
    secondaryButtonLink,
    theme = 'primary',
}: CTASectionProps) {
    // Theme-based styling
    const themeClasses = {
        primary: 'bg-gradient-to-r from-violet-600 to-purple-600 text-white',
        dark: 'bg-gray-900 text-white',
        light: 'bg-gray-100 text-gray-900',
    }

    const buttonVariants = {
        primary: { primary: 'secondary' as const, secondary: 'outline' as const },
        dark: { primary: 'default' as const, secondary: 'outline' as const },
        light: { primary: 'default' as const, secondary: 'outline' as const },
    }

    return (
        <section className={`py-20 lg:py-28 ${themeClasses[theme]}`}>
            <div className="container px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-4xl text-center"
                >
                    {/* Headline */}
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                        {headline}
                    </h2>

                    {/* Description */}
                    {description && (
                        <p className="mt-6 text-lg sm:text-xl opacity-90 max-w-2xl mx-auto">
                            {description}
                        </p>
                    )}

                    {/* CTA Buttons */}
                    <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Button
                            asChild
                            size="lg"
                            variant={buttonVariants[theme].primary}
                            className="px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                        >
                            <a href={buttonLink}>{buttonText}</a>
                        </Button>

                        {secondaryButtonText && secondaryButtonLink && (
                            <Button
                                asChild
                                size="lg"
                                variant={buttonVariants[theme].secondary}
                                className={`px-8 py-6 text-lg font-semibold transition-all duration-300 hover:scale-105 ${theme === 'primary' || theme === 'dark'
                                    ? 'border-white text-white hover:bg-white hover:text-gray-900'
                                    : ''
                                    }`}
                            >
                                <a href={secondaryButtonLink}>{secondaryButtonText}</a>
                            </Button>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
