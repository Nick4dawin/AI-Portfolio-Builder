'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { User, Briefcase, GraduationCap, Code, FileText, Settings, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ProfileEditor } from '@/components/editor/ProfileEditor'
import { ProjectEditor } from '@/components/editor/ProjectEditor'
import { ExperienceEditor } from '@/components/editor/ExperienceEditor'
import { EducationEditor } from '@/components/editor/EducationEditor'
import { SkillsEditor } from '@/components/editor/SkillsEditor'
import { PostEditor } from '@/components/editor/PostEditor'

export default function EditPortfolioPage() {
    const searchParams = useSearchParams()
    const initialTab = searchParams.get('tab') || 'profile'
    const [activeTab, setActiveTab] = useState(initialTab)

    return (
        <div className="container mx-auto py-8 px-4 max-w-6xl">
            <div className="mb-8">
                <Link href="/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4 transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                </Link>
                <h1 className="text-3xl font-bold">Edit Your Portfolio</h1>
                <p className="text-muted-foreground mt-2">
                    Manage all aspects of your portfolio from one place
                </p>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="grid grid-cols-3 lg:grid-cols-6 h-auto">
                    <TabsTrigger value="profile" className="flex items-center gap-2 py-3">
                        <User className="h-4 w-4" />
                        <span className="hidden sm:inline">Profile</span>
                    </TabsTrigger>
                    <TabsTrigger value="projects" className="flex items-center gap-2 py-3">
                        <Code className="h-4 w-4" />
                        <span className="hidden sm:inline">Projects</span>
                    </TabsTrigger>
                    <TabsTrigger value="experience" className="flex items-center gap-2 py-3">
                        <Briefcase className="h-4 w-4" />
                        <span className="hidden sm:inline">Experience</span>
                    </TabsTrigger>
                    <TabsTrigger value="education" className="flex items-center gap-2 py-3">
                        <GraduationCap className="h-4 w-4" />
                        <span className="hidden sm:inline">Education</span>
                    </TabsTrigger>
                    <TabsTrigger value="skills" className="flex items-center gap-2 py-3">
                        <Settings className="h-4 w-4" />
                        <span className="hidden sm:inline"> Skills</span>
                    </TabsTrigger>
                    <TabsTrigger value="blog" className="flex items-center gap-2 py-3">
                        <FileText className="h-4 w-4" />
                        <span className="hidden sm:inline">Blog</span>
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="profile">
                    <ProfileEditor />
                </TabsContent>

                <TabsContent value="projects">
                    <ProjectEditor />
                </TabsContent>

                <TabsContent value="experience">
                    <ExperienceEditor />
                </TabsContent>

                <TabsContent value="education">
                    <EducationEditor />
                </TabsContent>

                <TabsContent value="skills">
                    <SkillsEditor />
                </TabsContent>

                <TabsContent value="blog">
                    <PostEditor />
                </TabsContent>
            </Tabs>
        </div>
    )
}
