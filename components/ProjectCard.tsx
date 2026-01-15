'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ExternalLink, Github } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

/**
 * Project Card Component
 * 
 * Showcase project with image, description, tech stack, and links
 * Features glassmorphism and hover effects
 */
export interface ProjectCardProps {
    title: string
    slug: string
    shortDescription: string
    featuredImage: {
        url: string
        alt: string
    }
    technologies: string[]
    category: string
    liveUrl?: string
    githubUrl?: string
    featured?: boolean
    index: number
}

export function ProjectCard({
    title,
    slug,
    shortDescription,
    featuredImage,
    technologies,
    category,
    liveUrl,
    githubUrl,
    featured,
    index,
}: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -8 }}
            className="h-full"
        >
            <Card className="h-full flex flex-col overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 group">
                {/* Featured Badge */}
                {featured && (
                    <div className="absolute top-4 right-4 z-10">
                        <Badge className="bg-primary text-primary-foreground">
                            Featured
                        </Badge>
                    </div>
                )}

                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-muted">
                    <Image
                        src={featuredImage.url}
                        alt={featuredImage.alt}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {/* Overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <CardHeader>
                    {/* Category Badge */}
                    <Badge variant="outline" className="w-fit mb-2">
                        {category}
                    </Badge>

                    <Link href={`/projects/${slug}`}>
                        <h3 className="text-2xl font-bold group-hover:text-primary transition-colors cursor-pointer">
                            {title}
                        </h3>
                    </Link>
                </CardHeader>

                <CardContent className="flex-1">
                    <p className="text-muted-foreground leading-relaxed">
                        {shortDescription}
                    </p>

                    {/* Tech Stack */}
                    <div className="mt-4 flex flex-wrap gap-2">
                        {technologies.slice(0, 4).map((tech, i) => (
                            <span
                                key={i}
                                className="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded"
                            >
                                {tech}
                            </span>
                        ))}
                        {technologies.length > 4 && (
                            <span className="px-2 py-1 text-xs font-medium text-muted-foreground">
                                +{technologies.length - 4} more
                            </span>
                        )}
                    </div>
                </CardContent>

                <CardFooter className="gap-2">
                    {liveUrl && (
                        <Button asChild size="sm" className="flex-1">
                            <a href={liveUrl} target="_blank" rel="noopener noreferrer">
                                <ExternalLink className="mr-2 h-4 w-4" />
                                Live Demo
                            </a>
                        </Button>
                    )}
                    {githubUrl && (
                        <Button asChild size="sm" variant="outline" className="flex-1">
                            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
                                <Github className="mr-2 h-4 w-4" />
                                Code
                            </a>
                        </Button>
                    )}
                    {!liveUrl && !githubUrl && (
                        <Button asChild size="sm" variant="outline" className="w-full">
                            <Link href={`/projects/${slug}`}>
                                View Details
                            </Link>
                        </Button>
                    )}
                </CardFooter>
            </Card>
        </motion.div>
    )
}
