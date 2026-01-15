/**
 * Professional Template - Projects Section
 * 
 * Clean grid layout with professional presentation
 */

'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { ProjectsProps } from '@/lib/templates/types'

export function ProfessionalProjects({ projects, featured = false }: ProjectsProps) {
    const displayProjects = featured ? projects.filter(p => p.featured) : projects

    if (displayProjects.length === 0) return null

    return (
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
            <div className="container mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">
                        {featured ? 'Featured Projects' : 'Projects'}
                    </h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                    {displayProjects.map((project, index) => (
                        <motion.div
                            key={project.slug}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200"
                        >
                            {/* Project Image */}
                            {project.featuredImage && (
                                <div className="relative h-56 overflow-hidden bg-slate-900">
                                    <Image
                                        src={project.featuredImage.url}
                                        alt={project.featuredImage.alt}
                                        fill
                                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                    {/* Overlay on hover */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                            )}

                            {/* Content */}
                            <div className="p-6">
                                {/* Category Badge */}
                                {project.category && (
                                    <Badge variant="secondary" className="mb-3">
                                        {project.category}
                                    </Badge>
                                )}

                                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3 group-hover:text-yellow-600 transition-colors">
                                    {project.title}
                                </h3>

                                <p className="text-slate-600 mb-4 line-clamp-3">
                                    {project.shortDescription}
                                </p>

                                {/* Technologies */}
                                {project.technologies && project.technologies.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.slice(0, 5).map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-slate-100 text-slate-700 text-sm rounded-full border border-slate-200"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                {/* Links */}
                                <div className="flex gap-3 pt-4 border-t border-slate-200">
                                    {project.liveUrl && (
                                        <Button
                                            asChild
                                            size="sm"
                                            className="bg-yellow-500 hover:bg-yellow-600 text-slate-900"
                                        >
                                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink className="w-4 h-4 mr-2" />
                                                Live Demo
                                            </a>
                                        </Button>
                                    )}
                                    {project.githubUrl && (
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                            className="border-slate-300"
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
        </section>
    )
}
