'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { Loader2, Plus, Trash2, Edit, Calendar, MapPin, Building } from 'lucide-react'
import { LogoUpload } from '@/components/LogoUpload'

interface Experience {
    _id?: string
    company: string
    position: string
    location?: string
    employmentType?: string
    startDate: string
    endDate?: string
    current: boolean
    description?: string
    technologies: string[]
    companyLogoUrl?: string
}

export function ExperienceEditor() {
    const [loading, setLoading] = useState(false)
    const [experiences, setExperiences] = useState<Experience[]>([])
    const [editing, setEditing] = useState<Experience | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    useEffect(() => {
        fetchExperiences()
    }, [])

    const fetchExperiences = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/portfolio/experience')
            if (res.ok) {
                const data = await res.json()
                setExperiences(data.experiences || [])
            }
        } catch (error) {
            toast.error('Failed to load experience')
        } finally {
            setLoading(false)
        }
    }

    const handleSave = async (experience: Experience) => {
        try {
            const url = experience._id ? `/api/portfolio/experience` : '/api/portfolio/experience'
            // The API likely expects PUT/POST to same endpoint or specific ID endpoint
            // Based on ProjectEditor, update might be specific URL
            const finalUrl = experience._id ? `${url}/${experience._id}` : url
            const method = experience._id ? 'PUT' : 'POST'

            const res = await fetch(finalUrl, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(experience),
            })

            if (res.ok) {
                toast.success(experience._id ? 'Experience updated' : 'Experience added')
                fetchExperiences()
                setIsModalOpen(false)
                setEditing(null)
            } else {
                toast.error('Failed to save experience')
            }
        } catch (error) {
            toast.error('An error occurred')
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this experience?')) return

        try {
            const res = await fetch(`/api/portfolio/experience/${id}`, {
                method: 'DELETE',
            })

            if (res.ok) {
                toast.success('Experience deleted')
                fetchExperiences()
            } else {
                toast.error('Failed to delete experience')
            }
        } catch (error) {
            toast.error('An error occurred')
        }
    }

    const newExperience = (): Experience => ({
        company: '',
        position: '',
        location: '',
        employmentType: 'fulltime',
        startDate: '',
        current: false,
        description: '',
        technologies: [],
        companyLogoUrl: '',
    })

    const formatDate = (dateString?: string) => {
        if (!dateString) return ''
        return new Date(dateString).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })
    }

    const formatInputDate = (dateString?: string) => {
        if (!dateString) return ''
        return new Date(dateString).toISOString().split('T')[0]
    }

    if (loading && experiences.length === 0) {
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
                            <CardTitle>Work Experience</CardTitle>
                            <CardDescription>Manage your work history</CardDescription>
                        </div>
                        <Button onClick={() => { setEditing(newExperience()); setIsModalOpen(true); }}>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Experience
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {experiences.length === 0 ? (
                        <p className="text-muted-foreground text-center py-8">
                            No experience added yet. Click "Add Experience" to get started.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {experiences.map((exp) => (
                                <Card key={exp._id}>
                                    <CardContent className="pt-6">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="font-semibold text-lg">{exp.position}</h3>
                                                    <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                                                        {exp.employmentType}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                                                    <span className="flex items-center gap-1">
                                                        <Building className="h-3 w-3" />
                                                        {exp.company}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <MapPin className="h-3 w-3" />
                                                        {exp.location}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="h-3 w-3" />
                                                        {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                                                    </span>
                                                </div>

                                                {exp.description && (
                                                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                                                        {exp.description}
                                                    </p>
                                                )}

                                                <div className="flex gap-2 mt-3">
                                                    {exp.technologies.slice(0, 5).map((tech, i) => (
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
                                                    onClick={() => { setEditing(exp); setIsModalOpen(true); }}
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() => handleDelete(exp._id!)}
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
                    <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <CardHeader>
                            <CardTitle>{editing._id ? 'Edit Experience' : 'New Experience'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label>Company</Label>
                                    <Input
                                        value={editing.company}
                                        onChange={(e) => setEditing({ ...editing, company: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <LogoUpload
                                        label="Company Logo"
                                        initialUrl={editing.companyLogoUrl}
                                        onUpload={(url) => setEditing({ ...editing, companyLogoUrl: url })}
                                    />
                                </div>
                                <div>
                                    <Label>Position</Label>
                                    <Input
                                        value={editing.position}
                                        onChange={(e) => setEditing({ ...editing, position: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label>Location</Label>
                                    <Input
                                        value={editing.location || ''}
                                        onChange={(e) => setEditing({ ...editing, location: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <Label>Employment Type</Label>
                                    <select
                                        className="w-full border rounded-md p-2 h-10 bg-background"
                                        value={editing.employmentType}
                                        onChange={(e) => setEditing({ ...editing, employmentType: e.target.value })}
                                    >
                                        <option value="fulltime">Full-time</option>
                                        <option value="parttime">Part-time</option>
                                        <option value="contract">Contract</option>
                                        <option value="freelance">Freelance</option>
                                        <option value="internship">Internship</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label>Start Date</Label>
                                    <Input
                                        type="date"
                                        value={formatInputDate(editing.startDate)}
                                        onChange={(e) => setEditing({ ...editing, startDate: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <Label className="flex justify-between items-center">
                                        <span>End Date</span>
                                        <label className="flex items-center gap-2 text-sm font-normal cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={editing.current}
                                                onChange={(e) => setEditing({ ...editing, current: e.target.checked, endDate: undefined })}
                                                className="h-4 w-4"
                                            />
                                            I currently work here
                                        </label>
                                    </Label>
                                    <Input
                                        type="date"
                                        value={formatInputDate(editing.endDate)}
                                        onChange={(e) => setEditing({ ...editing, endDate: e.target.value })}
                                        disabled={editing.current}
                                    />
                                </div>
                            </div>

                            <div>
                                <Label>Description</Label>
                                <Textarea
                                    value={editing.description || ''}
                                    onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                                    rows={4}
                                    placeholder="Describe your role and achievements..."
                                />
                            </div>

                            <div>
                                <Label>Technologies (comma-separated)</Label>
                                <Input
                                    value={editing.technologies?.join(', ') || ''}
                                    onChange={(e) =>
                                        setEditing({
                                            ...editing,
                                            technologies: e.target.value.split(',').map((t) => t.trim()).filter(Boolean),
                                        })
                                    }
                                    placeholder="React, TypeScript, Node.js..."
                                />
                            </div>

                            <div className="flex gap-4 pt-4">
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
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    )
}
