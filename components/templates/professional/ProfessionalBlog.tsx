/**
 * Professional Template - Blog Section
 */

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Calendar, Clock } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import type { BlogProps } from '@/lib/templates/types'

export function ProfessionalBlog({ posts }: BlogProps) {
    if (posts.length === 0) return null

    return (
        <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Latest Articles</h2>
                    <div className="h-1 w-24 bg-gradient-to-r from-yellow-400 to-yellow-600 mx-auto" />
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {posts.map((post, index) => (
                        <motion.article
                            key={post.slug}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow border border-slate-200"
                        >
                            {post.featuredImage && (
                                <div className="relative h-48 bg-slate-900">
                                    <Image
                                        src={post.featuredImage.url}
                                        alt={post.featuredImage.alt}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            )}

                            <div className="p-6">
                                {post.category && (
                                    <Badge variant="secondary" className="mb-3">
                                        {post.category}
                                    </Badge>
                                )}

                                <h3 className="text-xl font-serif font-bold text-slate-900 mb-3 line-clamp-2">
                                    {post.title}
                                </h3>

                                {post.excerpt && (
                                    <p className="text-slate-600 text-sm mb-4 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                )}

                                <div className="flex items-center gap-4 text-xs text-slate-500 pt-4 border-t border-slate-200">
                                    {post.publishedAt && (
                                        <div className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            <span>{new Date(post.publishedAt).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })}</span>
                                        </div>
                                    )}
                                    {post.readTime && (
                                        <div className="flex items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            <span>{post.readTime} min read</span>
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
