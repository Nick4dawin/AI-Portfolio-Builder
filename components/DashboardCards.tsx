'use client'

import { FileText, MessageSquare, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ResumeUpload } from './ResumeUpload'

export function DashboardCards() {
    return (
        <div className="grid md:grid-cols-3 gap-6">
            {/* Upload Resume - Takes 2/3 width (2 columns) */}
            <div className="md:col-span-2">
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-2 border-primary/20 hover:border-primary/40 transition-colors h-full">
                    <div className="mb-4">
                        <FileText className="h-12 w-12 text-primary mb-4" />
                        <h3 className="text-xl font-bold mb-2">Upload Resume</h3>
                        <p className="text-muted-foreground mb-4">
                            Auto-fill your portfolio from your resume using AI
                        </p>
                    </div>
                    <ResumeUpload />
                </div>
            </div>

            {/* AI Chat and Edit in Studio - Stack in 1/3 width (1 column) */}
            <div className="flex flex-col gap-6">
                {/* AI Chat */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-2 border-primary/20 hover:border-primary/40 transition-colors">
                    <MessageSquare className="h-10 w-10 text-primary mb-3" />
                    <h3 className="text-lg font-bold mb-2">AI Chat</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                        Chat with AI to build your portfolio content
                    </p>
                    <Button asChild className="w-full" size="sm">
                        <Link href="/chat">Start Chat</Link>
                    </Button>
                </div>

                {/* Edit in Studio */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border-2 border-primary/20 hover:border-primary/40 transition-colors">
                    <Settings className="h-10 w-10 text-primary mb-3" />
                    <h3 className="text-lg font-bold mb-2">Edit in Studio</h3>
                    <p className="text-sm text-muted-foreground mb-3">
                        Manage your content in Sanity Studio
                    </p>
                    <Button asChild className="w-full" size="sm">
                        <Link href="/studio">Open Studio</Link>
                    </Button>
                </div>
            </div>
        </div>
    )
}
