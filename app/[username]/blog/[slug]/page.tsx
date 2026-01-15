import { getUserPortfolio, getAllUsernames, sanityClient } from '@/lib/sanity'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Calendar, Clock } from 'lucide-react'
import { format } from 'date-fns'

/**
 * Blog Post Detail Page
 * 
 * Route: /[username]/blog/[slug]
 * Displays individual blog post
 */

export async function generateStaticParams({ params }: { params: { username: string } }) {
    const data = await getUserPortfolio(params.username)
    const posts = data.posts || []

    return posts.map((post: any) => ({
        slug: post.slug?.current,
    }))
}

export async function generateMetadata({
    params
}: {
    params: { username: string; slug: string }
}) {
    const data = await getUserPortfolio(params.username)
    const post = data.posts?.find((p: any) => p.slug?.current === params.slug)

    if (!post) {
        return { title: 'Post Not Found' }
    }

    return {
        title: `${post.title} | Blog`,
        description: post.excerpt || post.title,
    }
}

export default async function BlogPostPage({
    params
}: {
    params: { username: string; slug: string }
}) {
    const { username, slug } = params
    const data = await getUserPortfolio(username)

    if (!data.profile) {
        notFound()
    }

    const post = data.posts?.find((p: any) => p.slug?.current === slug)

    if (!post) {
        notFound()
    }

    return (
        <article className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto max-w-4xl">
                {/* Header */}
                <div className="mb-12">
                    <div className="mb-6">
                        <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                            {post.category}
                        </span>
                    </div>

                    <h1 className="text-5xl font-bold mb-6">{post.title}</h1>

                    <div className="flex items-center gap-6 text-muted-foreground">
                        {post.publishedAt && (
                            <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4" />
                                <time dateTime={post.publishedAt}>
                                    {format(new Date(post.publishedAt), 'MMMM dd, yyyy')}
                                </time>
                            </div>
                        )}
                        {post.readTime && (
                            <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4" />
                                <span>{post.readTime} min read</span>
                            </div>
                        )}
                    </div>
                </div>

                {/* Featured Image */}
                {post.featuredImage?.asset?.url && (
                    <div className="relative w-full aspect-video rounded-2xl overflow-hidden mb-12">
                        <Image
                            src={post.featuredImage.asset.url}
                            alt={post.title}
                            fill
                            className="object-cover"
                            priority
                        />
                    </div>
                )}

                {/* Content */}
                <div className="prose prose-lg dark:prose-invert max-w-none">
                    {post.excerpt && (
                        <p className="lead text-xl text-muted-foreground mb-8">
                            {post.excerpt}
                        </p>
                    )}

                    <div className="whitespace-pre-wrap leading-relaxed">
                        {post.content}
                    </div>
                </div>

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                    <div className="mt-12 pt-8 border-t">
                        <h3 className="text-sm font-semibold mb-4">Tags</h3>
                        <div className="flex flex-wrap gap-2">
                            {post.tags.map((tag: string, index: number) => (
                                <span
                                    key={index}
                                    className="px-3 py-1 rounded-full bg-muted text-sm"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </article>
    )
}
