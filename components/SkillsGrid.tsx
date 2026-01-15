'use client'

import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'

/**
 * Skills Grid Component
 * 
 * Display technical skills grouped by category
 */
export interface Skill {
    name: string
    category: string
    proficiency: string
    icon?: string
    yearsOfExperience?: number
}

export interface SkillsGridProps {
    skills: Skill[]
}

const proficiencyColors = {
    beginner: 'bg-blue-500/10 text-blue-500',
    intermediate: 'bg-green-500/10 text-green-500',
    advanced: 'bg-purple-500/10 text-purple-500',
    expert: 'bg-orange-500/10 text-orange-500',
}

export function SkillsGrid({ skills }: SkillsGridProps) {
    // Group skills by category
    const groupedSkills = skills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
            acc[skill.category] = []
        }
        acc[skill.category].push(skill)
        return acc
    }, {} as Record<string, Skill[]>)

    return (
        <div className="space-y-12">
            {Object.entries(groupedSkills).map(([category, categorySkills], categoryIndex) => (
                <motion.div
                    key={category}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                >
                    <h3 className="text-2xl font-bold mb-6 capitalize">{category}</h3>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {categorySkills.map((skill, index) => {
                            const IconComponent = skill.icon ? (Icons as any)[skill.icon] || Icons.Code : Icons.Code

                            return (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.3, delay: index * 0.05 }}
                                    whileHover={{ scale: 1.05 }}
                                    className="group relative p-4 rounded-lg border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10"
                                >
                                    {/* Icon */}
                                    <div className="mb-3">
                                        <div className="inline-flex p-2 rounded-lg bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                                            <IconComponent className="h-6 w-6" />
                                        </div>
                                    </div>

                                    {/* Skill Name */}
                                    <h4 className="font-semibold mb-1">
                                        {skill.name}
                                    </h4>

                                    {/* Proficiency Badge */}
                                    <div className="flex items-center gap-2">
                                        <span className={`px-2 py-0.5 text-xs font-medium rounded ${proficiencyColors[skill.proficiency as keyof typeof proficiencyColors] || ''}`}>
                                            {skill.proficiency}
                                        </span>
                                        {skill.yearsOfExperience && (
                                            <span className="text-xs text-muted-foreground">
                                                {skill.yearsOfExperience}y
                                            </span>
                                        )}
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </motion.div>
            ))}
        </div>
    )
}
