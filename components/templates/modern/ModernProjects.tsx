/**
 * Modern Template - Projects Section
 * 
 * Masonry-style grid with glassmorphism cards
 */

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { ProjectsProps } from '@/lib/templates/types'

export function ModernProjects({ projects, featured = false }: ProjectsProps) {
    const displayProjects = featured ? projects.filter(p => p.featured) : projects

    if (displayProjects.length === 0) return null

    return (
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
            <div className="container mx-auto max-w-7xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-teal-400 bg-clip-text text-transparent">
                        {featured ? 'Featured Projects' : 'Projects'}
                    </h2>
                    <p className="text-slate-400 text-lg">Check out my recent work</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayProjects.map((project, index) => (
                        <motion.div
                            key={project.slug}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -8 }}
                            className="group relative bg-white/5 backdrop-blur-lg rounded-2xl overflow-hidden border border-purple-500/20 hover:border-teal-500/50 transition-all duration-300"
                        >
                            {/* Project Image */}
                            {project.featuredImage && (
                                <div className="relative h-56 overflow-hidden">
                                    <Image
                                        src={project.featuredImage.url}
                                        alt={project.featuredImage.alt}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                                </div>
                            )}

                            <div className="p-6">
                                {project.category && (
                                    <Badge variant="secondary" className="mb-3 bg-purple-500/20 text-purple-300 border-purple-500/30">
                                        {project.category}
                                    </Badge>
                                )}

                                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-teal-300 transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-slate-400 mb-4 line-clamp-3 text-sm">
                                    {project.shortDescription}
                                </p>

                                {/* Technologies */}
                                {project.technologies && project.technologies.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.slice(0, 4).map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-teal-500/10 text-teal-300 text-xs rounded-full border border-teal-500/30"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Links */}
                                <div className="flex gap-3">
                                    {project.liveUrl && (
                                        <Button
                                            asChild
                                            size="sm"
                                            className="bg-gradient-to-r from-purple-600 to-teal-600 hover:from-purple-500 hover:to-teal-500"
                                        >
                                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink className="w-4 h-4 mr-2" />
                                                Demo
                                            </a>
                                        </Button>
                                    )}
                                    {project.githubUrl && (
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                            className="border-purple-500/30 hover:border-teal-500/50 text-white"
                                        >
                                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                                <Github className="w-4 h-4 mr-2" />
                                                Code
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section >
    )
}
