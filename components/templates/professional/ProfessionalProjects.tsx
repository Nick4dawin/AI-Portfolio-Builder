'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { ProjectsProps } from '@/lib/templates/types'

export function ProfessionalProjects({ projects, featured = false }: ProjectsProps) {
    const displayProjects = featured ? projects.filter(p => p.featured) : projects

    if (displayProjects.length === 0) return null

    return (
        <section id="projects" className="py-20 md:py-32 bg-secondary/5">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16 md:mb-24"
                >
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground mb-6">
                        {featured ? 'Featured Projects' : 'Projects'}
                    </h2>
                    <div className="h-2 w-20 bg-primary rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 md:gap-12">
                    {displayProjects.map((project, index) => (
                        <motion.div
                            key={project.slug}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group flex flex-col bg-background rounded-3xl overflow-hidden border border-border/50 hover:border-primary/50 transition-colors shadow-sm hover:shadow-xl"
                        >
                            {/* Project Image */}
                            <div className="relative h-64 md:h-80 overflow-hidden bg-muted group-hover:border-b border-border/50 transition-colors">
                                {project.featuredImage ? (
                                    <>
                                        <Image
                                            src={project.featuredImage.url}
                                            alt={project.featuredImage.alt}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
                                    </>
                                ) : (
                                    <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${[
                                        'from-blue-600 to-violet-600',
                                        'from-emerald-500 to-teal-500',
                                        'from-orange-500 to-amber-500',
                                        'from-pink-500 to-rose-500',
                                        'from-indigo-500 to-cyan-500'
                                    ][index % 5]}`}>
                                        {project.imageGenerationStatus === 'generating' || project.imageGenerationStatus === 'pending' ? (
                                            <div className="flex flex-col items-center gap-2">
                                                <div className="animate-spin h-6 w-6 border-2 border-white border-t-transparent rounded-full" />
                                                <span className="text-white text-xs font-medium animate-pulse">Designing...</span>
                                            </div>
                                        ) : (
                                            <span className="text-white text-4xl font-bold opacity-20">{project.title.charAt(0)}</span>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex-1 p-8 flex flex-col relative z-10 -mt-20">
                                <div className="bg-background rounded-2xl p-6 shadow-lg border border-border flex-1 flex flex-col">
                                    {project.category && (
                                        <Badge variant="secondary" className="self-start mb-4 bg-secondary/10 text-secondary hover:bg-secondary/20 border-none">
                                            {project.category}
                                        </Badge>
                                    )}

                                    <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                                        {project.title}
                                    </h3>

                                    <p className="text-muted-foreground mb-6 line-clamp-3 leading-relaxed flex-1">
                                        {project.shortDescription}
                                    </p>

                                    {/* Technologies */}
                                    {project.technologies && project.technologies.length > 0 && (
                                        <div className="flex flex-wrap gap-2 mb-8">
                                            {project.technologies.slice(0, 4).map((tech, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-3 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                            {project.technologies.length > 4 && (
                                                <span className="px-3 py-1 bg-muted text-muted-foreground text-xs font-medium rounded-full">
                                                    +{project.technologies.length - 4}
                                                </span>
                                            )}
                                        </div>
                                    )}

                                    {/* Links */}
                                    <div className="flex items-center gap-4 mt-auto pt-6 border-t border-border">
                                        {project.liveUrl && (
                                            <Button
                                                asChild
                                                className="bg-primary hover:bg-primary/90 text-white rounded-full"
                                            >
                                                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                                    Live Demo <ExternalLink className="w-4 h-4 ml-2" />
                                                </a>
                                            </Button>
                                        )}
                                        {project.githubUrl && (
                                            <Button
                                                asChild
                                                variant="outline"
                                                className="rounded-full border-border hover:bg-muted"
                                            >
                                                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                                    Code <Github className="w-4 h-4 ml-2" />
                                                </a>
                                            </Button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
