'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Check } from 'lucide-react'

/**
 * Pricing Section Component
 * 
 * Beautiful pricing table with:
 * - Highlighted "popular" tiers
 * - Feature lists with checkmarks
 * - Hover animations
 * - Responsive grid layout
 * - Clear visual hierarchy
 * 
 * @param props - Pricing section data from Payload CMS
 */
export interface PricingSectionProps {
    heading: string
    subheading?: string
    tiers: Array<{
        name: string
        price: string
        period?: string
        description?: string
        features: Array<{ feature: string }>
        highlighted?: boolean
        ctaText: string
        ctaLink: string
    }>
}

export function PricingSection({ heading, subheading, tiers }: PricingSectionProps) {
    return (
        <section className="py-20 lg:py-28 bg-muted/30">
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

                {/* Pricing Grid */}
                <div className="grid gap-8 lg:grid-cols-3 lg:gap-6 max-w-6xl mx-auto">
                    {tiers.map((tier, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className={tier.highlighted ? 'lg:scale-105 lg:z-10' : ''}
                        >
                            <Card
                                className={`h-full flex flex-col relative ${tier.highlighted
                                        ? 'border-primary border-2 shadow-xl'
                                        : 'border-2'
                                    }`}
                            >
                                {/* Popular Badge */}
                                {tier.highlighted && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                        <Badge className="px-4 py-1 text-sm font-semibold">
                                            Most Popular
                                        </Badge>
                                    </div>
                                )}

                                <CardHeader className="text-center pb-8 pt-8">
                                    <h3 className="text-2xl font-bold">{tier.name}</h3>
                                    {tier.description && (
                                        <p className="text-sm text-muted-foreground mt-2">
                                            {tier.description}
                                        </p>
                                    )}

                                    {/* Price */}
                                    <div className="mt-6">
                                        <span className="text-5xl font-bold">{tier.price}</span>
                                        {tier.period && (
                                            <span className="text-muted-foreground ml-2">
                                                {tier.period}
                                            </span>
                                        )}
                                    </div>
                                </CardHeader>

                                <CardContent className="flex-1">
                                    {/* Features List */}
                                    <ul className="space-y-3">
                                        {tier.features.map((item, idx) => (
                                            <li key={idx} className="flex items-start gap-3">
                                                <Check className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                                                <span className="text-sm">{item.feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>

                                <CardFooter className="pt-6">
                                    <Button
                                        asChild
                                        className="w-full"
                                        size="lg"
                                        variant={tier.highlighted ? 'default' : 'outline'}
                                    >
                                        <a href={tier.ctaLink}>{tier.ctaText}</a>
                                    </Button>
                                </CardFooter>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
