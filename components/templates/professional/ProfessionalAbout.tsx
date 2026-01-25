'use client'

import { motion } from 'framer-motion'
import { MapPin, Mail, Calendar, Briefcase } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { AboutProps } from '@/lib/templates/types'

export function ProfessionalAbout({ bio, location, email }: AboutProps) {
    if (!bio) return null

    return (
        <section id="about" className="py-20 md:py-32 bg-background border-t border-border/50">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-start">

                    {/* Section Title */}
                    <div className="md:w-1/3 md:sticky md:top-24">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-4">About Me</h2>
                            <div className="h-2 w-20 bg-primary rounded-full mb-6" />
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                A brief overview of my professional background and location.
                            </p>
                        </motion.div>
                    </div>

                    {/* Content */}
                    <div className="md:w-2/3">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="prose prose-lg dark:prose-invert max-w-none text-muted-foreground leading-relaxed"
                        >
                            <div className="whitespace-pre-wrap font-light text-xl text-foreground">
                                {bio}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
                        >
                            {location && (
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/5 border border-secondary/10 hover:border-secondary/30 transition-colors">
                                    <div className="p-3 rounded-full bg-secondary/10 text-secondary">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Location</p>
                                        <p className="text-lg font-semibold text-foreground">{location}</p>
                                    </div>
                                </div>
                            )}

                            {email && (
                                <div className="flex items-center gap-4 p-4 rounded-2xl bg-primary/5 border border-primary/10 hover:border-primary/30 transition-colors">
                                    <div className="p-3 rounded-full bg-primary/10 text-primary">
                                        <Mail className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Email</p>
                                        <a href={`mailto:${email}`} className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
                                            {email}
                                        </a>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}
