/**
 * Professional Template - About Section
 */

'use client'

import { motion } from 'framer-motion'
import { MapPin, Mail } from 'lucide-react'
import type { AboutProps } from '@/lib/templates/types'

export function ProfessionalAbout({ bio, location, email }: AboutProps) {
    return (
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="container mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">About Me</h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                    className="prose prose-lg max-w-none"
                >
                    <p className="text-slate-700 leading-relaxed text-lg whitespace-pre-wrap">
                        {bio}
                    </p>
                </motion.div>

                {(location || email) && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-wrap gap-6 mt-8 justify-center"
                    >
                        {location && (
                            <div className="flex items-center gap-2 text-slate-600">
                                <MapPin className="w-5 h-5 text-yellow-500" />
                                <span>{location}</span>
                            </div>
                        )}
                        {email && (
                            <div className="flex items-center gap-2 text-slate-600">
                                <Mail className="w-5 h-5 text-yellow-500" />
                                <a href={`mailto:${email}`} className="hover:text-yellow-600 transition-colors">
                                    {email}
                                </a>
                            </div>
                        )}
                    </motion.div>
                )}
            </div>
        </section>
    )
}
