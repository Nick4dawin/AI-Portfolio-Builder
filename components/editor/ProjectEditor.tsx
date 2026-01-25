'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { LogoUpload } from '@/components/LogoUpload'
import { Loader2, Plus, Trash2, Edit, Sparkles } from 'lucide-react'

interface Project {
    _id?: string
    title: string
    shortDescription: string
    fullDescription?: string
    category: string
    technologies: string[]
    liveUrl?: string
    githubUrl?: string
    featured: boolean
    featuredImageUrl?: string
}

export function ProjectEditor() {
    const [loading, setLoading] = useState(false)
    const [projects, setProjects] = useState<Project[]>([])
    const [editing, setEditing] = useState<Project | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    useEffect(() => {
        fetchProjects()
    }, [])

    const fetchProjects = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/portfolio/projects')
            if (res.ok) {
                const data = await res.json()
                setProjects(data.projects)
            }
        } catch (error) {
            toast.error('Failed to load projects')
        } finally {
            setLoading(false)
        }
    }

    const handleSave = async (project: Project) => {
        try {
            const url = project._id ? `/api/portfolio/projects/${project._id}` : '/api/portfolio/projects'
            const method = project._id ? 'PUT' : 'POST'

            const res = await fetch(url, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(project),
            })

            if (res.ok) {
                toast.success(project._id ? 'Project updated' : 'Project created')
                fetchProjects()
                setIsModalOpen(false)
                setEditing(null)
            } else {
                toast.error('Failed to save project')
            }
        } catch (error) {
            toast.error('An error occurred')
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this project?')) return

        try {
            const res = await fetch(`/api/portfolio/projects/${id}`, {
                method: 'DELETE',
            })

            if (res.ok) {
                toast.success('Project deleted')
                fetchProjects()
            } else {
                toast.error('Failed to delete project')
            }
        } catch (error) {
            toast.error('An error occurred')
        }
    }

    const newProject = (): Project => ({
        title: '',
        shortDescription: '',
        fullDescription: '',
        category: 'web',
        technologies: [],
        featured: false,
    })

    if (loading) {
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
                            <CardTitle>Projects</CardTitle>
                            <CardDescription>Manage your portfolio projects</CardDescription>
                        </div>
                        <Button onClick={() => { setEditing(newProject()); setIsModalOpen(true); }}>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Project
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {projects.length === 0 ? (
                        <p className="text-muted-foreground text-center py-8">
                            No projects yet. Click "Add Project" to get started.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {projects.map((project) => (
                                <Card key={project._id}>
                                    <CardContent className="pt-6">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <h3 className="font-semibold">{project.title}</h3>
                                                <p className="text-sm text-muted-foreground mt-1">
                                                    {project.shortDescription}
                                                </p>
                                                <div className="flex gap-2 mt-2">
                                                    {project.technologies.slice(0, 3).map((tech, i) => (
                                                        <span key={i} className="text-xs bg-secondary px-2 py-1 rounded">
                                                            {tech}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className="flex gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => { setEditing(project); setIsModalOpen(true); }}
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() => handleDelete(project._id!)}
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

            {/* Simple Modal for editing */}
            {isModalOpen && editing && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <CardHeader>
                            <CardTitle>{editing._id ? 'Edit Project' : 'New Project'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label>Title</Label>
                                <Input
                                    value={editing.title}
                                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label>Short Description</Label>
                                <Input
                                    value={editing.shortDescription}
                                    onChange={(e) => setEditing({ ...editing, shortDescription: e.target.value })}
                                />
                            </div>
                            <div>
                                <Label>Full Description</Label>
                                <Textarea
                                    value={editing.fullDescription || ''}
                                    onChange={(e) => setEditing({ ...editing, fullDescription: e.target.value })}
                                    rows={4}
                                />
                            </div>
                            <div>
                                <Label>Category</Label>
                                <select
                                    className="w-full border rounded-md p-2"
                                    value={editing.category}
                                    onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                                >
                                    <option value="web">Web Development</option>
                                    <option value="mobile">Mobile App</option>
                                    <option value="design">Design</option>
                                    <option value="opensource">Open Source</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label>Featured Image or Architecture</Label>
                                    <div className="space-y-3 mt-2">
                                        <LogoUpload
                                            label="Project Image"
                                            initialUrl={editing.featuredImageUrl}
                                            onUpload={(url) => setEditing({ ...editing, featuredImageUrl: url })}
                                        />

                                        <div className="relative">
                                            <div className="absolute inset-0 flex items-center">
                                                <span className="w-full border-t" />
                                            </div>
                                            <div className="relative flex justify-center text-xs uppercase">
                                                <span className="bg-background px-2 text-muted-foreground">Or Generate with AI</span>
                                            </div>
                                        </div>

                                        <Button
                                            variant="outline"
                                            className="w-full gap-2 border-dashed"
                                            onClick={async () => {
                                                if (!editing.technologies.length && !editing.shortDescription) {
                                                    toast.error('Please add technologies and description first')
                                                    return
                                                }

                                                const btn = document.getElementById('generate-arch-btn') as HTMLButtonElement
                                                if (btn) btn.disabled = true;
                                                const originalText = btn ? btn.innerText : '';
                                                if (btn) btn.innerText = 'Generating...'
                                                toast.info('Designing system architecture...')

                                                try {
                                                    const res = await fetch('/api/ai/generate-architecture', {
                                                        method: 'POST',
                                                        headers: { 'Content-Type': 'application/json' },
                                                        body: JSON.stringify({
                                                            technologies: editing.technologies,
                                                            description: editing.shortDescription + '\n' + (editing.fullDescription || '')
                                                        })
                                                    })

                                                    if (res.ok) {
                                                        const data = await res.json()
                                                        if (data.svg) {
                                                            // Convert SVG to data URI
                                                            const base64Svg = Buffer.from(data.svg).toString('base64')
                                                            const dataUri = `data:image/svg+xml;base64,${base64Svg}`
                                                            setEditing(prev => prev ? ({ ...prev, featuredImageUrl: dataUri }) : null)
                                                            toast.success('Architecture diagram generated!')
                                                        }
                                                    } else {
                                                        toast.error('Failed to generate architecture')
                                                    }
                                                } catch (err) {
                                                    toast.error('Error generating architecture')
                                                } finally {
                                                    if (btn) {
                                                        btn.disabled = false;
                                                        btn.innerText = originalText;
                                                    }
                                                }
                                            }}
                                            id="generate-arch-btn"
                                            type="button"
                                        >
                                            <Sparkles className="w-4 h-4 text-purple-500" />
                                            Generate System Architecture
                                        </Button>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <Label>Technologies (comma-separated)</Label>
                                        <Input
                                            value={editing.technologies.join(', ')}
                                            onChange={(e) =>
                                                setEditing({
                                                    ...editing,
                                                    technologies: e.target.value.split(',').map((t) => t.trim()),
                                                })
                                            }
                                        />
                                    </div>
                                    <div className="flex gap-4 pt-4 mt-auto">
                                        <Button onClick={() => handleSave(editing)} className="flex-1">
                                            Save
                                        </Button>
                                        <Button
                                            variant="outline"
                                            onClick={() => { setIsModalOpen(false); setEditing(null); }}
                                            className="flex-1"
                                        >
                                            Cancel
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    )
}
