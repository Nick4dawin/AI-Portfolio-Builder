/**
 * Modern Template - Projects Section
 * Minimalist grid with clean typography and imagery
 */

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import type { ProjectsProps } from '@/lib/templates/types'

export function ModernProjects({ projects, featured = false }: ProjectsProps) {
    const displayProjects = featured ? projects.filter(p => p.featured) : projects

    if (displayProjects.length === 0) return null

    return (
        <section id="projects" className="py-24 px-4 sm:px-6 bg-white dark:bg-black">
            <div className="container mx-auto px-4 md:px-12 max-w-[1920px]">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
                    <div>
                        <span className="text-sm font-medium text-modern-secondary dark:text-gray-400 uppercase tracking-wider mb-4 block">• Portfolio</span>
                        <h2 className="text-5xl md:text-6xl font-medium text-modern-primary dark:text-white leading-tight">
                            {featured ? 'Selected Works' : 'All Projects'}
                        </h2>
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
                    {displayProjects.map((project, index) => (
                        <motion.div
                            key={project.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group cursor-pointer"
                        >
                            {/* Image Container */}
                            <div className="relative aspect-[16/10] bg-modern-tertiary dark:bg-[#111] rounded-xl overflow-hidden mb-8 transition-all duration-500 group-hover:aspect-[16/8]">
                                <div className="absolute inset-0 bg-black/5 dark:bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity z-10 duration-500" />

                                <div className="absolute top-6 right-6 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 flex gap-2">
                                    {project.liveUrl && (
                                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white dark:bg-black rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                                            <ArrowUpRight className="w-5 h-5 text-modern-primary dark:text-white" />
                                        </a>
                                    )}
                                    {project.githubUrl && (
                                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-white dark:bg-black rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                                            <Github className="w-5 h-5 text-modern-primary dark:text-white" />
                                        </a>
                                    )}
                                </div>

                                {project.featuredImage ? (
                                    <Image
                                        src={project.featuredImage.url}
                                        alt={project.featuredImage.alt}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-95"
                                    />
                                ) : (
                                    <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${[
                                        'from-pink-500 to-rose-500',
                                        'from-amber-200 to-yellow-400',
                                        'from-emerald-400 to-cyan-400',
                                        'from-violet-500 to-purple-500',
                                        'from-blue-400 to-indigo-500'
                                    ][index % 5]}`}>
                                        <span className="text-white text-3xl font-bold opacity-30">{project.title.charAt(0)}</span>
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex justify-between items-start gap-4">
                                <div className="flex-1">
                                    <h3 className="text-2xl font-medium text-modern-primary dark:text-white mb-2 group-hover:text-modern-secondary dark:group-hover:text-gray-300 transition-colors">
                                        {project.title}
                                    </h3>

                                    {/* Description - Revealed on Hover */}
                                    <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-all duration-500 ease-out mb-2">
                                        <p className="text-modern-secondary dark:text-gray-400 overflow-hidden leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                                            {project.shortDescription}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-2 text-sm text-modern-secondary dark:text-gray-400">
                                        {project.technologies?.map((tech, i) => (
                                            <span key={i} className="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded text-xs text-modern-primary dark:text-white">
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className="text-sm font-medium text-modern-primary dark:text-white border border-gray-200 dark:border-gray-700 px-3 py-1 rounded-full bg-white dark:bg-black">
                                    {project.category || 'Project'}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section >
    )
}
