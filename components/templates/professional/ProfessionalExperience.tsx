/**
 * Professional Template - Experience Timeline
 */

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Calendar, MapPin, Briefcase } from 'lucide-react'
import type { ExperienceProps } from '@/lib/templates/types'

export function ProfessionalExperience({ experiences }: { experiences: ExperienceProps[] }) {
    if (experiences.length === 0) return null

    return (
        <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Experience</h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto" />
                </motion.div>

                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-yellow-400 via-yellow-500 to-yellow-600 hidden md:block" />

                    <div className="space-y-12">
                        {experiences.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="relative"
                            >
                                {/* Timeline Dot */}
                                <div className="absolute left-8 w-4 h-4 bg-yellow-500 rounded-full border-4 border-white shadow-lg transform -translate-x-1/2 hidden md:block" />

                                {/* Content Card */}
                                <div className="md:ml-20 bg-white rounded-lg p-6 shadow-lg border border-slate-200 hover:shadow-xl transition-shadow">
                                    <div className="flex items-start gap-4">
                                        {/* Company Logo */}
                                        {exp.companyLogo && (
                                            <div className="flex-shrink-0 w-16 h-16 relative rounded-lg overflow-hidden border border-slate-200">
                                                <Image
                                                    src={exp.companyLogo.url}
                                                    alt={exp.companyLogo.alt}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        )}

                                        <div className="flex-1">
                                            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-2">
                                                {exp.position}
                                            </h3>
                                            <div className="flex flex-wrap gap-4 text-sm text-slate-600 mb-3">
                                                <div className="flex items-center gap-1">
                                                    <Briefcase className="w-4 h-4 text-yellow-500" />
                                                    <span className="font-semibold">{exp.company}</span>
                                                </div>
                                                {exp.location && (
                                                    <div className="flex items-center gap-1">
                                                        <MapPin className="w-4 h-4 text-yellow-500" />
                                                        <span>{exp.location}</span>
                                                    </div>
                                                )}
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4 text-yellow-500" />
                                                    <span>
                                                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                                                    </span>
                                                </div>
                                            </div>

                                            {exp.description && (
                                                <p className="text-slate-700 mb-4 whitespace-pre-wrap leading-relaxed">
                                                    {exp.description}
                                                </p>
                                            )}

                                            {exp.technologies && exp.technologies.length > 0 && (
                                                <div className="flex flex-wrap gap-2">
                                                    {exp.technologies.map((tech, idx) => (
                                                        <span
                                                            key={idx}
                                                            className="px-3 py-1 bg-yellow-50 text-yellow-700 text-sm rounded-full border border-yellow-200"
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
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
