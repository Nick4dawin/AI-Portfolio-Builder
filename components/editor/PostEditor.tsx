'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { Loader2, Plus, Trash2, Edit, FileText, Globe, Eye, Calendar } from 'lucide-react'

interface Post {
    _id?: string
    title: string
    slug: string
    excerpt?: string
    content: string
    category?: string
    tags: string[]
    published: boolean
    publishedAt?: string
    createdAt?: string
}

export function PostEditor() {
    const [loading, setLoading] = useState(false)
    const [posts, setPosts] = useState<Post[]>([])
    const [editing, setEditing] = useState<Post | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    useEffect(() => {
        fetchPosts()
    }, [])

    const fetchPosts = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/portfolio/posts')
            if (res.ok) {
                const data = await res.json()
                setPosts(data.posts || [])
            }
        } catch (error) {
            toast.error('Failed to load posts')
        } finally {
            setLoading(false)
        }
    }

    const handleSave = async (post: Post) => {
        try {
            const url = post._id ? `/api/portfolio/posts` : '/api/portfolio/posts'
            const finalUrl = post._id ? `${url}/${post._id}` : url
            const method = post._id ? 'PUT' : 'POST'

            const res = await fetch(finalUrl, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(post),
            })

            if (res.ok) {
                toast.success(post._id ? 'Post updated' : 'Post created')
                fetchPosts()
                setIsModalOpen(false)
                setEditing(null)
            } else {
                toast.error('Failed to save post')
            }
        } catch (error) {
            toast.error('An error occurred')
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this post?')) return

        try {
            const res = await fetch(`/api/portfolio/posts/${id}`, {
                method: 'DELETE',
            })

            if (res.ok) {
                toast.success('Post deleted')
                fetchPosts()
            } else {
                toast.error('Failed to delete post')
            }
        } catch (error) {
            toast.error('An error occurred')
        }
    }

    const newPost = (): Post => ({
        title: '',
        slug: '',
        content: '',
        tags: [],
        published: false,
    })

    const generateSlug = (title: string) => {
        return title
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)+/g, '')
    }

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'Draft'
        return new Date(dateString).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' })
    }

    if (loading && posts.length === 0) {
        return (
            <Card>
                <CardContent className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </CardContent>
            </Card>
        )
    }

    return (
        <div className="space-y-4">
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Blog Posts</CardTitle>
                            <CardDescription>Share your thoughts and knowledge</CardDescription>
                        </div>
                        <Button onClick={() => { setEditing(newPost()); setIsModalOpen(true); }}>
                            <Plus className="mr-2 h-4 w-4" />
                            New Post
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {posts.length === 0 ? (
                        <p className="text-muted-foreground text-center py-8">
                            No posts created yet. Click "New Post" to start writing.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {posts.map((post) => (
                                <Card key={post._id}>
                                    <CardContent className="pt-6">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="font-semibold text-lg">{post.title}</h3>
                                                    <span className={`text-xs px-2 py-0.5 rounded-full ${post.published ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                        {post.published ? 'Published' : 'Draft'}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                                                    <span className="flex items-center gap-1">
                                                        <Globe className="h-3 w-3" />
                                                        /{post.slug}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="h-3 w-3" />
                                                        {formatDate(post.publishedAt || post.createdAt)}
                                                    </span>
                                                </div>

                                                {post.excerpt && (
                                                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                                                        {post.excerpt}
                                                    </p>
                                                )}

                                                <div className="flex gap-2 mt-3">
                                                    {post.tags.slice(0, 5).map((tag, i) => (
                                                        <span key={i} className="text-xs bg-secondary px-2 py-1 rounded">
                                                            #{tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => { setEditing(post); setIsModalOpen(true); }}
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() => handleDelete(post._id!)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {isModalOpen && editing && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                        <CardHeader>
                            <CardTitle>{editing._id ? 'Edit Post' : 'New Post'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label>Title</Label>
                                    <Input
                                        value={editing.title}
                                        onChange={(e) => {
                                            const title = e.target.value
                                            const slug = !editing._id ? generateSlug(title) : editing.slug
                                            setEditing({ ...editing, title, slug })
                                        }}
                                        placeholder="Post Title"
                                    />
                                </div>
                                <div>
                                    <Label>Slug</Label>
                                    <div className="flex items-center">
                                        <span className="text-sm text-muted-foreground bg-muted h-10 px-3 flex items-center rounded-l-md border border-r-0">/</span>
                                        <Input
                                            value={editing.slug}
                                            onChange={(e) => setEditing({ ...editing, slug: generateSlug(e.target.value) })}
                                            className="rounded-l-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div>
                                <Label>Excerpt</Label>
                                <Textarea
                                    value={editing.excerpt || ''}
                                    onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
                                    rows={2}
                                    placeholder="Brief summary of the post..."
                                />
                            </div>

                            <div>
                                <Label>Category</Label>
                                <Input
                                    value={editing.category || ''}
                                    onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                                    placeholder="e.g. Technology, Thoughts, Tutorial"
                                />
                            </div>

                            <div>
                                <Label>Content (Markdown supported)</Label>
                                <Textarea
                                    value={editing.content}
                                    onChange={(e) => setEditing({ ...editing, content: e.target.value })}
                                    rows={15}
                                    className="font-mono"
                                    placeholder="# Write your post here..."
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label>Tags (comma-separated)</Label>
                                    <Input
                                        value={editing.tags?.join(', ') || ''}
                                        onChange={(e) =>
                                            setEditing({
                                                ...editing,
                                                tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean),
                                            })
                                        }
                                        placeholder="react, nextjs, webdev"
                                    />
                                </div>
                                <div className="flex items-end pb-2">
                                    <label className="flex items-center gap-2 text-sm font-medium cursor-pointer p-2 border rounded-md w-full hover:bg-muted/50 transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={editing.published}
                                            onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
                                            className="h-4 w-4"
                                        />
                                        <span>Publish this post</span>
                                        {editing.published && <Eye className="h-4 w-4 ml-auto text-green-600" />}
                                    </label>
                                </div>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <Button onClick={() => handleSave(editing)} className="flex-1">
                                    Save Post
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => { setIsModalOpen(false); setEditing(null); }}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    )
}


