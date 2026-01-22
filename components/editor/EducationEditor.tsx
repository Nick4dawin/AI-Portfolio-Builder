'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { Loader2, Plus, Trash2, Edit, Calendar, GraduationCap } from 'lucide-react'
import { LogoUpload } from '@/components/LogoUpload'

interface Education {
    _id?: string
    institution: string
    degree: string
    field?: string
    startDate: string
    endDate?: string
    current: boolean
    description?: string
    logo?: string
}

export function EducationEditor() {
    const [loading, setLoading] = useState(false)
    const [educations, setEducations] = useState<Education[]>([])
    const [editing, setEditing] = useState<Education | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    useEffect(() => {
        fetchEducations()
    }, [])

    const fetchEducations = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/portfolio/education')
            if (res.ok) {
                const data = await res.json()
                setEducations(data.education || [])
            }
        } catch (error) {
            toast.error('Failed to load education')
        } finally {
            setLoading(false)
        }
    }

    const handleSave = async (education: Education) => {
        try {
            const url = education._id ? `/api/portfolio/education` : '/api/portfolio/education'
            const finalUrl = education._id ? `${url}/${education._id}` : url
            const method = education._id ? 'PUT' : 'POST'

            const res = await fetch(finalUrl, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(education),
            })

            if (res.ok) {
                toast.success(education._id ? 'Education updated' : 'Education added')
                fetchEducations()
                setIsModalOpen(false)
                setEditing(null)
            } else {
                toast.error('Failed to save education')
            }
        } catch (error) {
            toast.error('An error occurred')
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this education entry?')) return

        try {
            const res = await fetch(`/api/portfolio/education/${id}`, {
                method: 'DELETE',
            })

            if (res.ok) {
                toast.success('Education deleted')
                fetchEducations()
            } else {
                toast.error('Failed to delete education')
            }
        } catch (error) {
            toast.error('An error occurred')
        }
    }

    const newEducation = (): Education => ({
        institution: '',
        degree: '',
        field: '',
        startDate: '',
        current: false,
        description: '',
        logo: '',
    })

    const formatDate = (dateString?: string) => {
        if (!dateString) return ''
        return new Date(dateString).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })
    }

    const formatInputDate = (dateString?: string) => {
        if (!dateString) return ''
        return new Date(dateString).toISOString().split('T')[0]
    }

    if (loading && educations.length === 0) {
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
                            <CardTitle>Education</CardTitle>
                            <CardDescription>Manage your academic background</CardDescription>
                        </div>
                        <Button onClick={() => { setEditing(newEducation()); setIsModalOpen(true); }}>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Education
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {educations.length === 0 ? (
                        <p className="text-muted-foreground text-center py-8">
                            No education added yet. Click "Add Education" to get started.
                        </p>
                    ) : (
                        <div className="space-y-4">
                            {educations.map((edu) => (
                                <Card key={edu._id}>
                                    <CardContent className="pt-6">
                                        <div className="flex items-start justify-between">
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="font-semibold text-lg">{edu.institution}</h3>
                                                </div>
                                                <div className="flex flex-col gap-1 text-sm text-muted-foreground mb-2">
                                                    <span className="flex items-center gap-1 font-medium text-foreground">
                                                        <GraduationCap className="h-4 w-4" />
                                                        {edu.degree} {edu.field ? `in ${edu.field}` : ''}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Calendar className="h-3 w-3" />
                                                        {formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}
                                                    </span>
                                                </div>

                                                {edu.description && (
                                                    <p className="text-sm text-muted-foreground mt-2 line-clamp-2">
                                                        {edu.description}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() => { setEditing(edu); setIsModalOpen(true); }}
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="destructive"
                                                    onClick={() => handleDelete(edu._id!)}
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
                            <CardTitle>{editing._id ? 'Edit Education' : 'New Education'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label>Institution / University</Label>
                                <Input
                                    value={editing.institution}
                                    onChange={(e) => setEditing({ ...editing, institution: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label>Degree</Label>
                                    <Input
                                        placeholder="e.g. Bachelor of Science"
                                        value={editing.degree}
                                        onChange={(e) => setEditing({ ...editing, degree: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <Label>Field of Study</Label>
                                    <Input
                                        placeholder="e.g. Computer Science"
                                        value={editing.field || ''}
                                        onChange={(e) => setEditing({ ...editing, field: e.target.value })}
                                    />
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
                                            I currently study here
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
                                    placeholder="Describe your achievements, GPA, or relevant coursework..."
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
