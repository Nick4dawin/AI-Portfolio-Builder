'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin } from 'lucide-react'
import Image from 'next/image'

/**
 * Timeline Item Component
 * 
 * Reusable timeline component for education and experience
 * Features: vertical timeline, logo, dates, description
 */
export interface TimelineItemProps {
    title: string
    subtitle: string
    organization: string
    location?: string
    startDate: string
    endDate?: string
    current?: boolean
    description?: string
    logo?: {
        url: string
        alt: string
    }
    technologies?: string[]
    index: number
}

export function TimelineItem({
    title,
    subtitle,
    organization,
    location,
    startDate,
    endDate,
    current,
    description,
    logo,
    technologies,
    index,
}: TimelineItemProps) {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    }

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative pl-8 md:pl-12 pb-12 last:pb-0"
        >
            {/* Timeline line */}
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

            {/* Timeline dot */}
            <div className="absolute left-0 top-2 w-4 h-4 -translate-x-[7px] rounded-full bg-primary border-4 border-background" />

            {/* Content card */}
            <div className="group relative rounded-lg border-2 border-primary/20 bg-card hover:border-primary/40 transition-all duration-300 p-6 hover:shadow-lg hover:shadow-primary/10">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Logo */}
                    {logo && (
                        <div className="shrink-0">
                            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted">
                                <Image
                                    src={logo.url}
                                    alt={logo.alt}
                                    fill
                                    className="object-contain p-2"
                                />
                            </div>
                        </div>
                    )}

                    {/* Content */}
                    <div className="flex-1">
                        {/* Header */}
                        <div className="mb-3">
                            <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                                {title}
                            </h3>
                            <p className="text-lg text-muted-foreground mb-2">
                                {organization} • {subtitle}
                            </p>

                            {/* Meta info */}
                            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                    <Calendar className="h-4 w-4" />
                                    {formatDate(startDate)} - {current ? 'Present' : endDate ? formatDate(endDate) : 'N/A'}
                                </span>
                                {location && (
                                    <span className="flex items-center gap-1">
                                        <MapPin className="h-4 w-4" />
                                        {location}
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Description */}
                        {description && (
                            <div className="prose prose-sm dark:prose-invert mb-4">
                                <p>{description}</p>
                            </div>
                        )}

                        {/* Technologies */}
                        {technologies && technologies.length > 0 && (
                            <div className="flex flex-wrap gap-2">
                                {technologies.map((tech, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 text-xs font-medium bg-primary/10 text-primary rounded-full"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    )
}
