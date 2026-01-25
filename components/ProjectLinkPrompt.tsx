'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Github, Globe, ExternalLink, Info } from 'lucide-react'
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip'

interface Project {
    title?: string
    name?: string
    description?: string
    technologies?: string[]
    githubUrl?: string
    liveUrl?: string
    [key: string]: any
}

interface ProjectLinkPromptProps {
    isOpen: boolean
    projects: Project[]
    onSave: (updatedProjects: Project[]) => void
    onSkip: () => void
}

export function ProjectLinkPrompt({ isOpen, projects, onSave, onSkip }: ProjectLinkPromptProps) {
    const [editedProjects, setEditedProjects] = useState<Project[]>(projects)

    // Sync state with props when projects change (e.g. when data is loaded)
    useEffect(() => {
        if (projects && projects.length > 0) {
            setEditedProjects(projects)
        }
    }, [projects])

    const handleLinkChange = (index: number, field: 'githubUrl' | 'liveUrl', value: string) => {
        const newProjects = [...editedProjects]
        newProjects[index] = { ...newProjects[index], [field]: value }
        setEditedProjects(newProjects)
    }

    const handleSave = () => {
        onSave(editedProjects)
    }

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onSkip()}>
            <DialogContent className="max-w-2xl max-h-[85vh] flex flex-col">
                <DialogHeader>
                    <DialogTitle>Add Project Links</DialogTitle>
                    <DialogDescription>
                        We found these projects in your resume. Add links to help recruiters check your work.
                        Leave empty to skip specific projects.
                    </DialogDescription>
                </DialogHeader>

                <div className="flex-1 overflow-y-auto py-4 space-y-6 pr-2">
                    {editedProjects.map((project, index) => (
                        <div key={index} className="p-4 border rounded-lg bg-card/50">
                            <div className="flex items-center gap-2 mb-3">
                                <h4 className="font-semibold text-sm text-primary">
                                    {project.title || project.name || 'Untitled Project'}
                                </h4>
                                {(project.description || (project.technologies && project.technologies.length > 0)) && (
                                    <TooltipProvider>
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <Info className="w-4 h-4 text-muted-foreground cursor-help" />
                                            </TooltipTrigger>
                                            <TooltipContent className="max-w-xs">
                                                <div className="space-y-2">
                                                    {project.description && (
                                                        <p className="text-xs">{project.description}</p>
                                                    )}
                                                    {project.technologies && project.technologies.length > 0 && (
                                                        <div className="flex flex-wrap gap-1">
                                                            {project.technologies.map((tech, i) => (
                                                                <span key={i} className="text-[10px] bg-secondary px-1 py-0.5 rounded">
                                                                    {tech}
                                                                </span>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            </TooltipContent>
                                        </Tooltip>
                                    </TooltipProvider>
                                )}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <Label className="text-xs flex items-center gap-1.5 text-muted-foreground">
                                        <Github className="w-3.5 h-3.5" />
                                        GitHub Repo
                                    </Label>
                                    <Input
                                        placeholder="https://github.com/username/repo"
                                        value={project.githubUrl || ''}
                                        onChange={(e) => handleLinkChange(index, 'githubUrl', e.target.value)}
                                        className="h-9 text-sm"
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    <Label className="text-xs flex items-center gap-1.5 text-muted-foreground">
                                        <Globe className="w-3.5 h-3.5" />
                                        Live Demo
                                    </Label>
                                    <Input
                                        placeholder="https://project-demo.com"
                                        value={project.liveUrl || ''}
                                        onChange={(e) => handleLinkChange(index, 'liveUrl', e.target.value)}
                                        className="h-9 text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <DialogFooter className="gap-2 sm:gap-0 mt-2">
                    <Button variant="outline" onClick={onSkip}>
                        Skip for Now
                    </Button>
                    <Button onClick={handleSave}>
                        Save & Continue
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
