'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { toast } from 'sonner'
import { Loader2, Plus, Trash2, Edit, Star } from 'lucide-react'

interface Skill {
    _id?: string
    name: string
    category: 'frontend' | 'backend' | 'design' | 'tools' | 'soft' | 'other'
    proficiency: 'beginner' | 'intermediate' | 'advanced' | 'expert'
    yearsOfExperience?: number
    icon?: string
}

export function SkillsEditor() {
    const [loading, setLoading] = useState(false)
    const [skills, setSkills] = useState<Skill[]>([])
    const [editing, setEditing] = useState<Skill | null>(null)
    const [isModalOpen, setIsModalOpen] = useState(false)

    useEffect(() => {
        fetchSkills()
    }, [])

    const fetchSkills = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/portfolio/skills')
            if (res.ok) {
                const data = await res.json()
                setSkills(data.skills || [])
            }
        } catch (error) {
            toast.error('Failed to load skills')
        } finally {
            setLoading(false)
        }
    }

    const handleSave = async (skill: Skill) => {
        try {
            const url = skill._id ? `/api/portfolio/skills` : '/api/portfolio/skills'
            const finalUrl = skill._id ? `${url}/${skill._id}` : url
            const method = skill._id ? 'PUT' : 'POST'

            const res = await fetch(finalUrl, {
                method,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(skill),
            })

            if (res.ok) {
                toast.success(skill._id ? 'Skill updated' : 'Skill added')
                fetchSkills()
                setIsModalOpen(false)
                setEditing(null)
            } else {
                toast.error('Failed to save skill')
            }
        } catch (error) {
            toast.error('An error occurred')
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this skill?')) return

        try {
            const res = await fetch(`/api/portfolio/skills/${id}`, {
                method: 'DELETE',
            })

            if (res.ok) {
                toast.success('Skill deleted')
                fetchSkills()
            } else {
                toast.error('Failed to delete skill')
            }
        } catch (error) {
            toast.error('An error occurred')
        }
    }

    const newSkill = (): Skill => ({
        name: '',
        category: 'frontend',
        proficiency: 'intermediate',
        yearsOfExperience: 1,
    })

    const getProficiencyColor = (prof: string) => {
        switch (prof) {
            case 'beginner': return 'bg-blue-100 text-blue-800'
            case 'intermediate': return 'bg-green-100 text-green-800'
            case 'advanced': return 'bg-purple-100 text-purple-800'
            case 'expert': return 'bg-orange-100 text-orange-800'
            default: return 'bg-gray-100 text-gray-800'
        }
    }

    const categoryLabels: Record<string, string> = {
        frontend: 'Frontend',
        backend: 'Backend',
        design: 'Design',
        tools: 'Tools & DevOps',
        soft: 'Soft Skills',
        other: 'Other'
    }

    if (loading && skills.length === 0) {
        return (
            <Card>
                <CardContent className="flex items-center justify-center py-12">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </CardContent>
            </Card>
        )
    }

    // Group skills by category
    const groupedSkills = skills.reduce((acc, skill) => {
        const cat = skill.category || 'other'
        if (!acc[cat]) acc[cat] = []
        acc[cat].push(skill)
        return acc
    }, {} as Record<string, Skill[]>)

    const categories = ['frontend', 'backend', 'design', 'tools', 'soft', 'other'] as const

    return (
        <div className="space-y-4">
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Skills</CardTitle>
                            <CardDescription>Manage your technical expertise</CardDescription>
                        </div>
                        <Button onClick={() => { setEditing(newSkill()); setIsModalOpen(true); }}>
                            <Plus className="mr-2 h-4 w-4" />
                            Add Skill
                        </Button>
                    </div>
                </CardHeader>
                <CardContent>
                    {skills.length === 0 ? (
                        <p className="text-muted-foreground text-center py-8">
                            No skills added yet. Click "Add Skill" to get started.
                        </p>
                    ) : (
                        <div className="space-y-6">
                            {categories.map((category) => {
                                const categorySkills = groupedSkills[category]
                                if (!categorySkills?.length) return null

                                return (
                                    <div key={category} className="space-y-3">
                                        <h3 className="font-medium text-sm text-muted-foreground uppercase tracking-wider">
                                            {categoryLabels[category]}
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                                            {categorySkills.map((skill) => (
                                                <div key={skill._id} className="flex items-center justify-between p-3 border rounded-lg bg-card hover:bg-accent/5 transition-colors group">
                                                    <div>
                                                        <div className="font-medium">{skill.name}</div>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <span className={`text-xs px-2 py-0.5 rounded-full ${getProficiencyColor(skill.proficiency)}`}>
                                                                {skill.proficiency}
                                                            </span>
                                                            {skill.yearsOfExperience && (
                                                                <span className="text-xs text-muted-foreground">
                                                                    {skill.yearsOfExperience} yr{skill.yearsOfExperience !== 1 ? 's' : ''}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                                        <Button
                                                            size="icon"
                                                            variant="ghost"
                                                            className="h-8 w-8"
                                                            onClick={() => { setEditing(skill); setIsModalOpen(true); }}
                                                        >
                                                            <Edit className="h-3 w-3" />
                                                        </Button>
                                                        <Button
                                                            size="icon"
                                                            variant="ghost"
                                                            className="h-8 w-8 text-destructive hover:text-destructive"
                                                            onClick={() => handleDelete(skill._id!)}
                                                        >
                                                            <Trash2 className="h-3 w-3" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </CardContent>
            </Card>

            {isModalOpen && editing && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <Card className="max-w-md w-full max-h-[90vh] overflow-y-auto">
                        <CardHeader>
                            <CardTitle>{editing._id ? 'Edit Skill' : 'New Skill'}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <Label>Skill Name</Label>
                                <Input
                                    value={editing.name}
                                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                                    placeholder="e.g. React"
                                />
                            </div>

                            <div>
                                <Label>Category</Label>
                                <select
                                    className="w-full border rounded-md p-2 h-10 bg-background"
                                    value={editing.category}
                                    onChange={(e) => setEditing({ ...editing, category: e.target.value as any })}
                                >
                                    {Object.entries(categoryLabels).map(([value, label]) => (
                                        <option key={value} value={value}>{label}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label>Proficiency</Label>
                                    <select
                                        className="w-full border rounded-md p-2 h-10 bg-background"
                                        value={editing.proficiency}
                                        onChange={(e) => setEditing({ ...editing, proficiency: e.target.value as any })}
                                    >
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced</option>
                                        <option value="expert">Expert</option>
                                    </select>
                                </div>
                                <div>
                                    <Label>Years of Experience</Label>
                                    <Input
                                        type="number"
                                        min="0"
                                        step="0.5"
                                        value={editing.yearsOfExperience || ''}
                                        onChange={(e) => setEditing({ ...editing, yearsOfExperience: parseFloat(e.target.value) || 0 })}
                                    />
                                </div>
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
