/**
 * Modern Template - Content Sections
 * Experience, Education, Skills, Blog
 * Minimalist, clean list layouts
 */

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowUpRight, MapPin, Calendar, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { AboutProps, ExperienceProps, EducationProps, SkillsProps, BlogProps } from '@/lib/templates/types'
import { getSkillIcon } from '@/lib/skill-icons'

// Helper for date formatting
const formatDate = (dateStr?: string) => {
    if (!dateStr) return ''
    return new Date(dateStr).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })
}

// About Section - Clean & Simple
export function ModernAbout({ bio, location, email }: AboutProps) {
    if (!bio) return null
    return (
        <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-white dark:bg-black">
            <div className="container mx-auto px-4 md:px-12 max-w-[1920px]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <span className="text-sm font-medium text-modern-secondary dark:text-gray-400 uppercase tracking-wider">• About Me</span>
                    </div>
                    <div className="lg:col-span-8">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <p className="text-3xl md:text-4xl font-light text-modern-primary dark:text-white leading-tight mb-12">
                                {bio}
                            </p>

                            <div className="flex flex-wrap gap-8 text-sm font-medium text-modern-secondary dark:text-gray-400">
                                {location && (
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-modern-primary dark:bg-white" />
                                        {location}
                                    </div>
                                )}
                                {email && (
                                    <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-modern-primary dark:hover:text-white transition-colors">
                                        <div className="w-2 h-2 rounded-full bg-modern-primary dark:bg-white" />
                                        {email}
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    )
}

// Experience Section - The "Journey" Look
export function ModernExperience({ experiences }: { experiences: ExperienceProps[] }) {
    if (experiences.length === 0) return null

    return (
        <section id="experience" className="py-24 px-4 sm:px-6 bg-modern-tertiary dark:bg-[#111]">
            <div className="container mx-auto px-4 md:px-12 max-w-[1920px]">
                {/* Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
                    <div className="lg:col-span-6">
                        <span className="text-sm font-medium text-modern-primary dark:text-white mb-4 block">• Experiences</span>
                        <h2 className="text-5xl md:text-6xl font-medium text-modern-primary dark:text-white leading-tight">
                            Explore My <br />Journey
                        </h2>
                    </div>
                    <div className="lg:col-span-6 flex items-end justify-between">
                        <p className="text-modern-secondary dark:text-gray-400 max-w-md">
                            Over the past years, I've had the opportunity to work on a wide range of projects, collaborating with accurate teams and clients to bring creative visions to life.
                        </p>
                        <a href="#" className="hidden md:flex items-center gap-2 text-sm font-medium text-modern-primary dark:text-white border-b border-modern-primary dark:border-white pb-0.5">
                            Book A Call <ArrowUpRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>

                {/* List */}
                <div className="space-y-8">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-white dark:bg-black rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 dark:hover:border-gray-800"
                        >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex-1">
                                    <h3 className="text-2xl font-medium text-modern-primary dark:text-white mb-2">
                                        {exp.position} @ {exp.company}, {exp.location}
                                    </h3>
                                    <div className="flex items-center gap-3 text-sm text-modern-secondary dark:text-gray-400 mb-4">
                                        <span>• {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                                    </div>
                                    <p className="text-modern-secondary dark:text-gray-400 max-w-2xl line-clamp-2 mb-6 group-hover:line-clamp-none transition-all">
                                        {exp.description}
                                    </p>
                                </div>

                                <div className="flex flex-col items-end gap-6">
                                    <div className="flex gap-3">
                                        {exp.technologies?.slice(0, 3).map((tech, i) => (
                                            <span key={i} className="px-4 py-2 bg-modern-tertiary dark:bg-[#222] rounded-full text-xs font-medium text-modern-primary dark:text-white">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                    {/* Link button removed as requested */}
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
        <section id="education" className="py-24 px-4 sm:px-6 bg-white dark:bg-black">
            <div className="container mx-auto px-4 md:px-12 max-w-[1920px]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <span className="text-sm font-medium text-modern-secondary dark:text-gray-400 uppercase tracking-wider">• Education</span>
                    </div>
                    <div className="lg:col-span-8 space-y-12">
                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="border-b border-gray-100 dark:border-gray-800 pb-12 last:border-0"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <h3 className="text-2xl font-medium text-modern-primary dark:text-white">{edu.institution}</h3>
                                        <p className="text-lg text-modern-secondary dark:text-gray-400 mt-1">{edu.degree}</p>
                                    </div>
                                    <span className="text-sm font-medium text-modern-primary dark:text-white bg-modern-tertiary dark:bg-[#111] px-3 py-1 rounded-full">
                                        {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                                    </span>
                                </div>
                                {edu.description && (
                                    <p className="text-modern-secondary dark:text-gray-400 leading-relaxed max-w-2xl">{edu.description}</p>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

// Skills Section
export function ModernSkills({ skills }: SkillsProps) {
    if (skills.length === 0) return null

    // Group skills by category
    const categories = Array.from(new Set(skills.map(s => s.category || 'Other')))

    return (
        <section id="skills" className="py-24 px-4 sm:px-6 bg-modern-tertiary dark:bg-[#111]">
            <div className="container mx-auto px-4 md:px-12 max-w-[1920px]">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-4">
                        <span className="text-sm font-medium text-modern-secondary dark:text-gray-400 uppercase tracking-wider">• Expertise</span>
                        <h2 className="text-4xl font-medium text-modern-primary dark:text-white mt-4">Skills & Tools</h2>
                    </div>
                    <div className="lg:col-span-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {categories.map((category) => (
                                <div key={category}>
                                    <h4 className="text-lg font-medium text-modern-primary dark:text-white mb-6 border-b border-gray-200 dark:border-gray-800 pb-2">{category}</h4>
                                    <div className="flex flex-wrap gap-3">
                                        {skills.filter(s => s.category === category).map((skill, idx) => {
                                            const SkillIcon: React.ComponentType<{ className?: string }> = getSkillIcon(skill.name) as any
                                            return (
                                                <span key={idx} className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-black rounded-lg text-sm text-modern-secondary dark:text-gray-400 border border-gray-100 dark:border-gray-800 shadow-sm">
                                                    <SkillIcon className="w-4 h-4 text-modern-primary dark:text-white" />
                                                    {skill.name}
                                                </span>
                                            )
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

// Blog Section
export function ModernBlog({ posts }: BlogProps) {
    if (posts.length === 0) return null

    return (
        <section id="blog" className="py-24 px-4 sm:px-6 bg-white dark:bg-black">
            <div className="container mx-auto px-4 md:px-12 max-w-[1920px]">
                <div className="flex justify-between items-end mb-16">
                    <div>
                        <span className="text-sm font-medium text-modern-secondary dark:text-gray-400 uppercase tracking-wider mb-2 block">• Blog</span>
                        <h2 className="text-4xl font-medium text-modern-primary dark:text-white">Latest Thoughts</h2>
                    </div>
                    <a href="#" className="flex items-center gap-2 text-sm font-medium text-modern-primary dark:text-white hover:opacity-70">
                        View all posts <ArrowRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {posts.map((post, index) => (
                        <motion.article
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="group cursor-pointer"
                        >
                            <div className="aspect-[4/3] bg-modern-tertiary dark:bg-[#111] rounded-xl overflow-hidden mb-6 relative">
                                {post.featuredImage ? (
                                    <Image src={post.featuredImage.url} alt={post.featuredImage.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-modern-secondary dark:text-gray-500 bg-gray-100 dark:bg-[#111]">No Image</div>
                                )}
                            </div>
                            <div className="flex items-center gap-3 text-sm text-modern-secondary dark:text-gray-400 mb-3">
                                <span>{post.category || 'Design'}</span>
                                <span>•</span>
                                <span>{new Date(post.publishedAt || '').toLocaleDateString()}</span>
                            </div>
                            <h3 className="text-xl font-medium text-modern-primary dark:text-white mb-3 group-hover:text-amber-700 transition-colors">
                                {post.title}
                            </h3>
                            <p className="text-modern-secondary dark:text-gray-400 line-clamp-2">
                                {post.excerpt}
                            </p>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    )
}
