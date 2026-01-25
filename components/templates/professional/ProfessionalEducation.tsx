'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Calendar, GraduationCap } from 'lucide-react'
import type { EducationProps } from '@/lib/templates/types'

// Helper to format dates to "Month Year"
const formatDate = (dateString?: string) => {
    if (!dateString) return ''
    return new Date(dateString).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
}

export function ProfessionalEducation({ education }: { education: EducationProps[] }) {
    if (education.length === 0) return null

    return (
        <section id="education" className="py-20 md:py-32 bg-secondary/5">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 md:mb-24"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">Education</h2>
                    <div className="h-2 w-20 bg-primary rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group flex flex-col bg-background p-8 rounded-3xl border border-border/50 hover:border-primary/50 hover:shadow-xl transition-all"
                        >
                            <div className="flex items-start gap-6">
                                {edu.logo ? (
                                    <div className="w-16 h-16 relative rounded-2xl overflow-hidden bg-white shadow-sm border border-border/50 shrink-0">
                                        <Image
                                            src={edu.logo.url}
                                            alt={edu.logo.alt}
                                            fill
                                            className="object-contain p-2"
                                        />
                                    </div>
                                ) : (
                                    <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center shrink-0">
                                        <GraduationCap className="w-8 h-8 text-primary" />
                                    </div>
                                )}

                                <div className="flex-1">
                                    <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                                        {edu.degree}
                                    </h3>
                                    <p className="text-lg text-secondary font-medium mb-3">{edu.institution}</p>

                                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
                                        <div className="flex items-center gap-1.5 bg-secondary/5 px-2.5 py-0.5 rounded-full text-secondary">
                                            <Calendar className="w-3.5 h-3.5" />
                                            <span>{formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}</span>
                                        </div>
                                        {edu.field && (
                                            <span className="px-2.5 py-0.5 rounded-full border border-border">
                                                {edu.field}
                                            </span>
                                        )}
                                    </div>

                                    {edu.description && (
                                        <p className="text-muted-foreground leading-relaxed">
                                            {edu.description}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
