import { getUserPortfolio } from '@/lib/sanity'
import { BlogCard } from '@/components/BlogCard'
import { notFound } from 'next/navigation'

/**
 * Blog Page
 * 
 * Route: /[username]/blog
 * Displays all blog posts
 */

export default async function BlogPage({ params }: { params: { username: string } }) {
    const { username } = params
    const data = await getUserPortfolio(username)

    if (!data.profile) {
        notFound()
    }

    const posts = data.posts || []

    return (
        <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto">
                <div className="mb-16">
                    <h1 className="text-5xl font-bold mb-4">Blog</h1>
                    <p className="text-xl text-muted-foreground">
                        {posts.length} article{posts.length !== 1 ? 's' : ''} published
                    </p>
                </div>

                {posts.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="text-muted-foreground text-lg">No blog posts yet.</p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {posts.map((post: any, index: number) => (
                            <BlogCard
                                key={post._id}
                                title={post.title}
                                slug={post.slug?.current || ''}
                                excerpt={post.excerpt}
                                featuredImage={post.featuredImage?.asset ? {
                                    url: post.featuredImage.asset.url,
                                    alt: post.title
                                } : undefined}
                                category={post.category}
                                publishedAt={post.publishedAt}
                                readTime={post.readTime}
                                tags={post.tags || []}
                                index={index}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
