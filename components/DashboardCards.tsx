'use client'

import { FileText, MessageSquare, Edit } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { ResumeUpload } from './ResumeUpload'
import { TiltCard } from './ui/TiltCard'
import { motion } from 'framer-motion'

interface DashboardCardsProps {
    hasProfile?: boolean
}

export function DashboardCards({ hasProfile = false }: DashboardCardsProps) {
    return (
        <div className="grid md:grid-cols-3 gap-6">
            {/* Upload Resume - Takes 2/3 width (2 columns) */}
            <div className="md:col-span-2">
                <TiltCard className="h-full">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-2 border-primary/20 hover:border-primary/40 transition-colors h-full">
                        <div className="mb-4">
                            <FileText className="h-12 w-12 text-primary mb-4" />
                            <h3 className="text-xl font-bold mb-2">
                                {hasProfile ? 'Upload Updated Resume' : 'Upload Resume'}
                            </h3>
                            <p className="text-muted-foreground mb-4">
                                {hasProfile
                                    ? 'Update your portfolio content by uploading a new resume'
                                    : 'Auto-fill your portfolio from your resume using AI'}
                            </p>
                        </div>
                        <ResumeUpload />
                    </div>
                </TiltCard>
            </div>

            {/* AI Chat and Edit in Studio - Stack in 1/3 width (1 column) */}
            <div className="flex flex-col gap-6">
                {/* AI Chat */}
                <TiltCard className="h-full">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-2 border-primary/20 hover:border-primary/40 transition-colors h-full">
                        <MessageSquare className="h-10 w-10 text-primary mb-3" />
                        <h3 className="text-lg font-bold mb-2">AI Chat</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                            Chat with AI to build your portfolio content
                        </p>
                        <Button asChild className="w-full" size="sm">
                            <Link href="/chat">Start Chat</Link>
                        </Button>
                    </div>
                </TiltCard>

                {/* Edit Portfolio */}
                <TiltCard className="h-full">
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-2 border-primary/20 hover:border-primary/40 transition-colors h-full">
                        <Card className="col-span-full p-0 border-none shadow-none bg-transparent">
                            <CardHeader className="p-0 mb-3">
                                <CardTitle className="text-lg font-bold">Edit Your Portfolio</CardTitle>
                                <CardDescription className="text-sm text-muted-foreground">
                                    Customize your portfolio content with our built-in editor
                                </CardDescription>
                            </CardHeader>
                            <CardContent className="p-0">
                                <Link href="/dashboard/edit">
                                    <Button className="w-full sm:w-auto" size="sm">
                                        <Edit className="mr-2 h-4 w-4" />
                                        Edit Portfolio
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    </div>
                </TiltCard>
            </div>
        </div>
    )
}
