'use client'

import { motion } from 'framer-motion'
import type { SkillsProps } from '@/lib/templates/types'
import { getSkillIcon } from '@/lib/skill-icons'

export function ProfessionalSkills({ skills }: SkillsProps) {
    if (skills.length === 0) return null

    return (
        <section id="skills" className="py-20 md:py-32 bg-background">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 md:mb-24"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">Skills & Expertise</h2>
                    <div className="h-2 w-20 bg-secondary rounded-full" />
                </motion.div>

                <div className="flex flex-wrap gap-4 md:gap-6">
                    {skills.map((skill, idx) => {
                        const SkillIcon: React.ComponentType<{ className?: string }> = getSkillIcon(skill.name) as any
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.03 }}
                                className="group flex items-center gap-3 px-5 py-3 md:px-6 md:py-4 bg-secondary/5 hover:bg-primary/5 text-foreground font-medium rounded-2xl border border-transparent hover:border-primary/20 transition-all cursor-default"
                            >
                                <SkillIcon className="w-6 h-6 text-secondary group-hover:text-primary transition-colors" />
                                <span className="group-hover:text-primary transition-colors">{skill.name}</span>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
