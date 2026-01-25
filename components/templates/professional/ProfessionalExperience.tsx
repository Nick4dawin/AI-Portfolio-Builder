'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase } from 'lucide-react'
import type { ExperienceProps } from '@/lib/templates/types'

// Helper to format dates to "Month Year"
const formatDate = (dateString?: string) => {
    if (!dateString) return ''
    return new Date(dateString).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

export function ProfessionalExperience({ experiences }: { experiences: ExperienceProps[] }) {
    if (experiences.length === 0) return null

    return (
        <section id="experience" className="py-20 md:py-32 bg-background">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 md:mb-24"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">Experience</h2>
                    <div className="h-2 w-20 bg-secondary rounded-full" />
                </motion.div>

                <div className="relative max-w-4xl">
                    {/* Timeline Line */}
                    <div className="absolute left-0 md:left-8 top-4 bottom-0 w-[2px] bg-gradient-to-b from-primary/20 via-primary/20 to-transparent" />

                    <div className="space-y-16">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative pl-8 md:pl-24"
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-[-5px] md:left-[27px] top-1 w-4 h-4 bg-background rounded-full border-4 border-primary z-10" />

                                <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
                                    {/* Company Logo (if available) */}
                                    {exp.companyLogo && (
                                        <div className="hidden md:block w-16 h-16 relative rounded-xl overflow-hidden bg-white shadow-sm border border-border flex-shrink-0">
                                            <Image
                                                src={exp.companyLogo.url}
                                                alt={exp.companyLogo.alt}
                                                fill
                                                className="object-contain p-2"
                                            />
                                        </div>
                                    )}

                                    <div className="flex-1">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between mb-2">
                                            <h3 className="text-2xl font-bold text-foreground">{exp.position}</h3>
                                            <div className="flex items-center gap-2 text-primary font-medium mt-1 md:mt-0 bg-primary/5 px-3 py-1 rounded-full w-fit">
                                                <Calendar className="w-4 h-4" />
                                                <span className="text-sm">
                                                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="text-lg text-secondary font-medium mb-4 flex flex-wrap gap-4">
                                            <div className="flex items-center gap-2">
                                                <Briefcase className="w-4 h-4" />
                                                <span>{exp.company}</span>
                                            </div>
                                            {exp.location && (
                                                <div className="flex items-center gap-2 text-muted-foreground">
                                                    <MapPin className="w-4 h-4" />
                                                    <span>{exp.location}</span>
                                                </div>
                                            )}
                                        </div>

                                        {exp.description && (
                                            <div className="prose prose-slate dark:prose-invert max-w-none mb-6 text-muted-foreground leading-relaxed">
                                                <p className="whitespace-pre-wrap">{exp.description}</p>
                                            </div>
                                        )}

                                        {exp.technologies && exp.technologies.length > 0 && (
                                            <div className="flex flex-wrap gap-2">
                                                {exp.technologies.map((tech, idx) => (
                                                    <span
                                                        key={idx}
                                                        className="px-3 py-1 bg-secondary/10 text-secondary text-xs font-semibold rounded-full hover:bg-secondary/20 transition-colors"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
