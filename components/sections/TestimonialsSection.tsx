'use client'

import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import Image from 'next/image'
import { Star } from 'lucide-react'

/**
 * Testimonials Section Component
 * 
 * Social proof section featuring:
 * - Customer testimonials with photos
 * - Star ratings
 * - Grid or carousel layout
 * - Staggered animations
 * - Professional presentation
 * 
 * @param props - Testimonials section data from Payload CMS
 */
export interface TestimonialsSectionProps {
    heading: string
    subheading?: string
    testimonials: Array<{
        quote: string
        author: string
        role: string
        company?: string
        avatar?: {
            url: string
            alt: string
        }
        rating?: number
    }>
    layout?: 'grid' | 'carousel'
}

export function TestimonialsSection({
    heading,
    subheading,
    testimonials,
    layout = 'grid',
}: TestimonialsSectionProps) {
    // Render star rating
    const renderStars = (rating: number = 5) => {
        return (
            <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                        key={idx}
                        className={`h-4 w-4 ${idx < rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                    />
                ))}
            </div>
        )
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

                {/* Testimonials Grid */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <Card className="h-full flex flex-col hover:shadow-lg transition-shadow duration-300">
                                <CardContent className="p-6 flex flex-col h-full">
                                    {/* Rating */}
                                    <div className="mb-4">
                                        {renderStars(testimonial.rating)}
                                    </div>

                                    {/* Quote */}
                                    <blockquote className="flex-1 text-muted-foreground mb-6 leading-relaxed">
                                        "{testimonial.quote}"
                                    </blockquote>

                                    {/* Author Info */}
                                    <div className="flex items-center gap-4 mt-auto">
                                        {/* Avatar */}
                                        <div className="relative h-12 w-12 rounded-full overflow-hidden bg-muted shrink-0">
                                            {testimonial.avatar ? (
                                                <Image
                                                    src={testimonial.avatar.url}
                                                    alt={testimonial.avatar.alt}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary font-semibold">
                                                    {testimonial.author.charAt(0)}
                                                </div>
                                            )}
                                        </div>

                                        {/* Name and Title */}
                                        <div className="min-w-0">
                                            <div className="font-semibold text-foreground">
                                                {testimonial.author}
                                            </div>
                                            <div className="text-sm text-muted-foreground truncate">
                                                {testimonial.role}
                                                {testimonial.company && ` at ${testimonial.company}`}
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
