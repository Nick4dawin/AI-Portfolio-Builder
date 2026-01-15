'use client'

import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

/**
 * Blog Card Component
 * 
 * Blog post preview with featured image and meta info
 */
export interface BlogCardProps {
    title: string
    slug: string
    excerpt: string
    featuredImage?: {
        url: string
        alt: string
    }
    category: string
    publishedAt: string
    readTime?: number
    tags?: string[]
    index: number
}

export function BlogCard({
    title,
    slug,
    excerpt,
    featuredImage,
    category,
    publishedAt,
    readTime,
    tags,
    index,
}: BlogCardProps) {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString('en-US', {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
        })
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="h-full"
        >
            <Link href={`/blog/${slug}`}>
                <Card className="h-full flex flex-col overflow-hidden border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 group cursor-pointer">
                    {/* Featured Image */}
                    {featuredImage && (
                        <div className="relative h-48 overflow-hidden bg-muted">
                            <Image
                                src={featuredImage.url}
                                alt={featuredImage.alt}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                        </div>
                    )}

                    <CardHeader>
                        {/* Category Badge */}
                        <Badge className="w-fit mb-3">
                            {category}
                        </Badge>

                        <h3 className="text-xl font-bold group-hover:text-primary transition-colors line-clamp-2">
                            {title}
                        </h3>
                    </CardHeader>

                    <CardContent className="flex-1 flex flex-col">
                        {/* Excerpt */}
                        <p className="text-muted-foreground leading-relaxed line-clamp-3 mb-4">
                            {excerpt}
                        </p>

                        {/* Meta Info */}
                        <div className="mt-auto flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {formatDate(publishedAt)}
                            </span>
                            {readTime && (
                                <span className="flex items-center gap-1">
                                    <Clock className="h-4 w-4" />
                                    {readTime} min read
                                </span>
                            )}
                        </div>

                        {/* Tags */}
                        {tags && tags.length > 0 && (
                            <div className="mt-4 flex flex-wrap gap-2">
                                {tags.slice(0, 3).map((tag, i) => (
                                    <span
                                        key={i}
                                        className="px-2 py-1 text-xs bg-muted rounded"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </Link>
        </motion.div>
    )
}
