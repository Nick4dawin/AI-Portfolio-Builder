/**
 * Professional Template - Education Section
 */

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Calendar, GraduationCap } from 'lucide-react'
import type { EducationProps } from '@/lib/templates/types'

export function ProfessionalEducation({ education }: { education: EducationProps[] }) {
    if (education.length === 0) return null

    return (
        <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Education</h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto" />
                </motion.div>

                <div className="space-y-8">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-slate-50 rounded-lg p-6 border border-slate-200 hover:shadow-lg transition-shadow"
                        >
                            <div className="flex items-start gap-4">
                                {edu.logo && (
                                    <div className="flex-shrink-0 w-16 h-16 relative rounded-lg overflow-hidden border border-slate-200 bg-white">
                                        <Image
                                            src={edu.logo.url}
                                            alt={edu.logo.alt}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                )}

                                <div className="flex-1">
                                    <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">
                                        {edu.degree}
                                    </h3>
                                    <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-3">
                                        <div className="flex items-center gap-1">
                                            <GraduationCap className="w-4 h-4 text-yellow-500" />
                                            <span className="font-semibold">{edu.institution}</span>
                                        </div>
                                        {edu.field && (
                                            <span className="text-slate-500">• {edu.field}</span>
                                        )}
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4 text-yellow-500" />
                                            <span>
                                                {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
                                            </span>
                                        </div>
                                    </div>

                                    {edu.description && (
                                        <p className="text-slate-700 whitespace-pre-wrap leading-relaxed">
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
