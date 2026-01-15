/**
 * Professional Template - Skills Display
 */

'use client'

import { motion } from 'framer-motion'
import type { SkillsProps } from '@/lib/templates/types'
import { getSkillIcon } from '@/lib/skill-icons'

export function ProfessionalSkills({ skills }: SkillsProps) {
    if (skills.length === 0) return null

    return (
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Skills & Expertise</h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto" />
                </motion.div>

                <div className="flex flex-wrap gap-4 justify-center max-w-5xl mx-auto">
                    {skills.map((skill, idx) => {
                        const SkillIcon: React.ComponentType<{ className?: string }> = getSkillIcon(skill.name) as any
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.03 }}
                                className="flex items-center gap-2 px-4 py-2.5 bg-slate-50 text-slate-700 font-medium rounded-lg border-2 border-slate-200 hover:border-yellow-400 transition-all group"
                            >
                                <SkillIcon className="w-5 h-5 text-slate-600 group-hover:text-yellow-600 transition-colors" />
                                <span>{skill.name}</span>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
