/**
 * Modern Template - Remaining Sections
 * Includes: About, Experience, Education, Skills, Blog
 */

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Mail, Calendar, Briefcase, GraduationCap, Clock, Tag } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { AboutProps, ExperienceProps, EducationProps, SkillsProps, BlogProps } from '@/lib/templates/types'
import { getSkillIcon } from '@/lib/skill-icons'

// About Section
export function ModernAbout({ bio, location, email }: AboutProps) {
    return (
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 to-slate-950">
            <div className="container mx-auto max-w-4xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">About Me</h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-purple-500/20"
                >
                    <p className="text-slate-300 text-lg leading-relaxed whitespace-pre-wrap mb-6">
                        {bio}
                    </p>

                    {(location || email) && (
                        <div className="flex flex-wrap gap-6 justify-center pt-6 border-t border-purple-500/20">
                            {location && (
                                <div className="flex items-center gap-2 text-teal-300">
                                    <MapPin className="w-5 h-5" />
                                    <span>{location}</span>
                                </div>
                            )}
                            {email && (
                                <div className="flex items-center gap-2 text-teal-300">
                                    <Mail className="w-5 h-5" />
                                    <a href={`mailto:${email}`} className="hover:text-purple-300 transition-colors">
                                        {email}
                                    </a>
                                </div>
                            )}
                        </div>
                    )}
                </motion.div>
            </div>
        </section>
    )
}

// Experience Section
export function ModernExperience({ experiences }: { experiences: ExperienceProps[] }) {
    if (experiences.length === 0) return null

    return (
        <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">Experience</h2>
                </motion.div>

                <div className="space-y-6">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20 hover:border-teal-500/50 transition-all"
                        >
                            <div className="flex items-start gap-4">
                                {exp.companyLogo && (
                                    <div className="flex-shrink-0 w-16 h-16 relative rounded-xl overflow-hidden border border-purple-500/30">
                                        <Image src={exp.companyLogo.url} alt={exp.companyLogo.alt} fill className="object-cover" />
                                    </div>
                                )}

                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold text-white mb-2">{exp.position}</h3>
                                    <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-3">
                                        <div className="flex items-center gap-1">
                                            <Briefcase className="w-4 h-4 text-purple-400" />
                                            <span className="text-purple-300">{exp.company}</span>
                                        </div>
                                        {exp.location && (
                                            <div className="flex items-center gap-1">
                                                <MapPin className="w-4 h-4 text-teal-400" />
                                                <span>{exp.location}</span>
                                            </div>
                                        )}
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4 text-teal-400" />
                                            <span>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                                        </div>
                                    </div>

                                    {exp.description && (
                                        <p className="text-slate-300 mb-4 whitespace-pre-wrap">{exp.description}</p>
                                    )}

                                    {exp.technologies && exp.technologies.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {exp.technologies.map((tech, idx) => (
                                                <span key={idx} className="px-3 py-1 bg-teal-500/10 text-teal-300 text-sm rounded-full border border-teal-500/30">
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
        </section>
    )
}

// Education Section
export function ModernEducation({ education }: { education: EducationProps[] }) {
    if (education.length === 0) return null

    return (
        <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 to-slate-950">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">Education</h2>
                </motion.div>

                <div className="grid gap-6">
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20"
                        >
                            <div className="flex items-start gap-4">
                                {edu.logo && (
                                    <div className="flex-shrink-0 w-16 h-16 relative rounded-xl overflow-hidden border border-purple-500/30">
                                        <Image src={edu.logo.url} alt={edu.logo.alt} fill className="object-cover" />
                                    </div>
                                )}

                                <div>
                                    <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                                    <div className="flex flex-wrap gap-4 text-sm text-slate-400 mb-3">
                                        <div className="flex items-center gap-1">
                                            <GraduationCap className="w-4 h-4 text-purple-400" />
                                            <span className="text-purple-300">{edu.institution}</span>
                                        </div>
                                        {edu.field && <span>• {edu.field}</span>}
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-4 h-4 text-teal-400" />
                                            <span>{edu.startDate} - {edu.current ? 'Present' : edu.endDate}</span>
                                        </div>
                                    </div>

                                    {edu.description && (
                                        <p className="text-slate-300 whitespace-pre-wrap">{edu.description}</p>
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

// Skills Section
export function ModernSkills({ skills }: SkillsProps) {
    if (skills.length === 0) return null

    return (
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">Skills & Expertise</h2>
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
                                transition={{ delay: idx * 0.02 }}
                                className="flex items-center gap-2 px-4 py-2.5 bg-white/5 backdrop-blur-lg text-teal-300 rounded-lg border border-purple-500/30 hover:border-teal-500/50 hover:bg-white/10 transition-all group"
                            >
                                <SkillIcon className="w-5 h-5 text-purple-400 group-hover:text-teal-400 transition-colors" />
                                <span className="font-medium">{skill.name}</span>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

// Blog Section
export function ModernBlog({ posts }: BlogProps) {
    if (posts.length === 0) return null

    return (
        <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-900 to-slate-950">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">Latest Articles</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post, index) => (
                        <motion.article
                            key={post.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border border-purple-500/20 hover:border-teal-500/50 transition-all"
                        >
                            {post.featuredImage && (
                                <div className="relative h-48">
                                    <Image src={post.featuredImage.url} alt={post.featuredImage.alt} fill className="object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                                </div>
                            )}

                            <div className="p-6">
                                {post.category && (
                                    <Badge className="mb-3 bg-purple-500/20 text-purple-300 border-purple-500/30">{post.category}</Badge>
                                )}

                                <h3 className="text-xl font-bold text-white mb-3 line-clamp-2">{post.title}</h3>
                                {post.excerpt && (
                                    <p className="text-slate-400 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                                )}

                                <div className="flex items-center gap-4 text-xs text-slate-500">
                                    {post.publishedAt && (
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
                                        </div>
                                    )}
                                    {post.readTime && (
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            <span>{post.readTime} min</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    )
}
