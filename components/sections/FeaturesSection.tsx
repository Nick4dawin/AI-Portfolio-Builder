'use client'

import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

/**
 * Features Section Component
 * 
 * Displays a grid of product features with:
 * - Dynamic icon support via Lucide icons
 * - Staggered animation on scroll
 * - Flexible column layouts (2, 3, or 4 columns)
 * - Hover effects for engagement
 * 
 * @param props - Features section data from Payload CMS
 */
export interface FeaturesSectionProps {
    heading: string
    subheading?: string
    features: Array<{
        icon: string
        title: string
        description: string
    }>
    layout?: 'grid-2' | 'grid-3' | 'grid-4'
}

export function FeaturesSection({
    heading,
    subheading,
    features,
    layout = 'grid-3',
}: FeaturesSectionProps) {
    // Layout configuration
    const gridClasses = {
        'grid-2': 'md:grid-cols-2',
        'grid-3': 'md:grid-cols-2 lg:grid-cols-3',
        'grid-4': 'md:grid-cols-2 lg:grid-cols-4',
    }

    return (
        <section className="py-20 lg:py-28 bg-background">
            <div className="container px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="mx-auto max-w-3xl text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                        {heading}
                    </h2>
                    {subheading && (
                        <p className="mt-4 text-lg text-muted-foreground">
                            {subheading}
                        </p>
                    )}
                </div>

                {/* Features Grid */}
                <div className={`grid gap-8 ${gridClasses[layout]}`}>
                    {features.map((feature, index) => {
                        // Dynamically get the icon component with fallback
                        const IconComponent = (Icons as any)[feature.icon] || Icons.Zap

                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-100px' }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                            >
                                <Card className="h-full border-2 hover:border-primary transition-all duration-300 hover:shadow-lg group">
                                    <CardContent className="p-6">
                                        {/* Icon with fallback */}
                                        <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
                                            <IconComponent className="h-6 w-6" />
                                        </div>

                                        {/* Title */}
                                        <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                                            {feature.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-muted-foreground leading-relaxed">
                                            {feature.description}
                                        </p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
