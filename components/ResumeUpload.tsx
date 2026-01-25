'use client'

import { useState, useEffect } from 'react'
import { Upload, FileText, Check, Loader2, AlertCircle, CheckCircle, Sparkles, Edit, Image as ImageIcon, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { PhotoUpload } from './PhotoUpload'
import { ProjectLinkPrompt } from './ProjectLinkPrompt'
import Link from 'next/link'

export interface ResumeUploadProps {
    onStateChange?: (hasContent: boolean) => void
}

export function ResumeUpload({ onStateChange }: ResumeUploadProps = {}) {
    const [isDragOver, setIsDragOver] = useState(false)
    const [file, setFile] = useState<File | null>(null)
    const [isUploading, setIsUploading] = useState(false)
    const [parsedData, setParsedData] = useState<any>(null)
    const [pendingData, setPendingData] = useState<any>(null)
    const [showLinkPrompt, setShowLinkPrompt] = useState(false)
    const [isSaved, setIsSaved] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const router = useRouter()

    // Notify parent when we have content to show
    useEffect(() => {
        const hasContent = !!file || !!parsedData || isSaved
        onStateChange?.(hasContent)
    }, [file, parsedData, isSaved, onStateChange])

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(true)
    }

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(false)
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        setIsDragOver(false)
        const droppedFile = e.dataTransfer.files[0]
        if (droppedFile && (droppedFile.type === 'application/pdf' || droppedFile.name.endsWith('.docx'))) {
            setFile(droppedFile)
            setError(null)
        } else {
            setError('Please upload a PDF or DOCX file')
        }
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0]
        if (selectedFile) {
            setFile(selectedFile)
            setError(null)
        }
    }

    // Check if we need to show the link prompt
    const checkProjectLinks = (data: any) => {
        if (!data.projects || data.projects.length === 0) {
            setParsedData(data)
            return
        }

        const needsLinks = data.projects.some((p: any) => !p.githubUrl && !p.liveUrl)
        if (needsLinks) {
            setPendingData(data)
            setShowLinkPrompt(true)
        } else {
            setParsedData(data)
        }
    }

    const handleUpload = async () => {
        if (!file) return

        setIsUploading(true)
        setError(null)

        const formData = new FormData()
        formData.append('file', file)

        try {
            const response = await fetch('/api/resume/upload', {
                method: 'POST',
                body: formData,
            })

            if (!response.ok) {
                throw new Error('Failed to upload and parse resume')
            }

            const data = await response.json()
            checkProjectLinks(data)
        } catch (err) {
            console.error(err)
            setError('Failed to process resume. Please try again.')
        } finally {
            setIsUploading(false)
        }
    }

    const handleLinkPromptSave = (updatedProjects: any[]) => {
        if (pendingData) {
            setParsedData({
                ...pendingData,
                projects: updatedProjects
            })
            setPendingData(null)
            setShowLinkPrompt(false)
        }
    }

    const handleLinkPromptSkip = () => {
        if (pendingData) {
            setParsedData(pendingData)
            setPendingData(null)
            setShowLinkPrompt(false)
        }
    }

    const handleSave = async () => {
        if (!parsedData) return

        setIsSaving(true)
        try {
            const response = await fetch('/api/resume/save', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(parsedData),
            })

            if (!response.ok) {
                throw new Error('Failed to save data')
            }

            const data = await response.json()

            // Trigger background image generation if we have new projects
            if (data.projectIds && data.projectIds.length > 0) {
                // Fire and forget - don't await this so user can proceed
                fetch('/api/portfolio/projects/generate-images', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ projectIds: data.projectIds })
                }).catch(err => console.error('Failed to trigger background generation', err))
            }

            // Refresh to show new data
            router.refresh()
            // Show success state
            setIsSaved(true)
            setParsedData(null)
            setFile(null)
        } catch (err) {
            console.error(err)
            setError('Failed to save to portfolio')
        } finally {
            setIsSaving(false)
        }
    }

    if (isSaved) {
        return (
            <div className="space-y-6 p-6">
                {/* Success Animation */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto"
                >
                    <CheckCircle className="w-8 h-8" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center"
                >
                    <h3 className="text-2xl font-bold text-green-700 mb-2">Portfolio Created!</h3>
                    <p className="text-muted-foreground mb-6">
                        Your resume has been parsed successfully. Complete these final steps:
                    </p>
                </motion.div>

                {/* Photo Upload Card */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 p-6 rounded-xl border-2 border-blue-200 dark:border-blue-800"
                >
                    <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <ImageIcon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-semibold text-lg mb-1">Step 1: Add Your Photo</h4>
                            <p className="text-sm text-muted-foreground">Upload a professional profile picture (optional)</p>
                        </div>
                    </div>
                    <PhotoUpload onComplete={() => router.refresh()} />
                    <Button
                        variant="ghost"
                        className="w-full mt-4"
                        onClick={() => {
                            // Just refresh to show the next step
                            setIsSaved(false)
                            router.refresh()
                        }}
                    >
                        Skip for Now →
                    </Button>
                </motion.div>

                {/* Template Selection Card */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 p-6 rounded-xl border-2 border-purple-200 dark:border-purple-800 cursor-pointer"
                    onClick={() => router.push('/dashboard/templates')}
                >
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Sparkles className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-semibold text-lg mb-1">Step 2: Choose Your Template</h4>
                            <p className="text-sm text-muted-foreground">Select from 3 professional designs</p>
                        </div>
                    </div>
                </motion.div>

                {/* Optional: Edit in Studio */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    className="pt-4 border-t"
                >
                    <Link
                        href="/studio"
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center justify-center gap-2"
                    >
                        <Edit className="w-4 h-4" />
                        Advanced Editing in Studio
                    </Link>
                </motion.div>
            </div>
        )
    }

    if (parsedData) {
        return (
            <div className="space-y-6">
                {/* ATS Score Card */}
                {parsedData.atsScore !== undefined && (
                    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl border border-border shadow-sm mb-4">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h3 className="text-lg font-bold flex items-center gap-2">
                                    <Sparkles className="h-5 w-5 text-yellow-500" />
                                    ATS Score
                                </h3>
                                <p className="text-sm text-muted-foreground">Based on industry standards</p>
                            </div>
                            <div className={`text-3xl font-bold ${parsedData.atsScore >= 70 ? 'text-green-600' : parsedData.atsScore >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                                {parsedData.atsScore}/100
                            </div>
                        </div>

                        {/* Breakdown */}
                        <div className="grid grid-cols-3 sm:grid-cols-3 gap-2 mb-4 text-center">
                            <div className="p-2 bg-muted rounded-lg col-span-1">
                                <div className="text-[10px] sm:text-xs text-muted-foreground truncate">Completeness</div>
                                <div className="font-semibold text-sm sm:text-base">{parsedData.atsBreakdown?.completeness || 0}/30</div>
                            </div>
                            <div className="p-2 bg-muted rounded-lg col-span-1">
                                <div className="text-[10px] sm:text-xs text-muted-foreground truncate">Impact</div>
                                <div className="font-semibold text-sm sm:text-base">{parsedData.atsBreakdown?.impact || 0}/40</div>
                            </div>
                            <div className="p-2 bg-muted rounded-lg col-span-1">
                                <div className="text-[10px] sm:text-xs text-muted-foreground truncate">Skills</div>
                                <div className="font-semibold text-sm sm:text-base">{parsedData.atsBreakdown?.skills || 0}/30</div>
                            </div>
                        </div>

                        {/* Feedback */}
                        {parsedData.atsFeedback && parsedData.atsFeedback.length > 0 && (
                            <div className="space-y-2">
                                <p className="text-xs font-semibold uppercase text-muted-foreground">Improvements Needed:</p>
                                <ul className="space-y-1">
                                    {parsedData.atsFeedback.map((tip: string, idx: number) => (
                                        <li key={idx} className="text-sm flex items-start gap-2 text-orange-700 dark:text-orange-400">
                                            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                            <span>{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}

                <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-xl border border-green-200 dark:border-green-800">
                    <h3 className="text-lg font-semibold flex items-center gap-2 mb-4">
                        <Check className="h-5 w-5 text-green-600" />
                        Resume Parsed Successfully
                    </h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                        <p className="font-semibold text-foreground">We extracted:</p>
                        <ul className="list-disc list-inside space-y-1">
                            <li>{parsedData.personalInfo?.fullName || 'Profile information'}</li>
                            <li><span className="font-medium">{parsedData.education?.length || 0}</span> Education {parsedData.education?.length === 1 ? 'entry' : 'entries'}</li>
                            <li><span className="font-medium">{parsedData.experience?.length || 0}</span> Experience {parsedData.experience?.length === 1 ? 'entry' : 'entries'}</li>
                            <li><span className="font-medium">{parsedData.projects?.length || 0}</span> {parsedData.projects?.length === 1 ? 'Project' : 'Projects'}</li>
                            <li><span className="font-medium">{parsedData.skills?.length || 0}</span> Skills</li>
                        </ul>
                    </div>
                </div>

                {/* Tagline Editor */}
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-border">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                        <Edit className="h-4 w-4" />
                        Edit Tagline
                    </h4>
                    <p className="text-sm text-muted-foreground mb-4">
                        A short, punchy intro for your portfolio hero section.
                    </p>
                    <div className="relative">
                        <textarea
                            value={parsedData.personalInfo?.tagline || ''}
                            maxLength={200}
                            className="w-full px-3 py-2 text-sm border rounded-md bg-background min-h-[80px] pr-12 resize-none"
                            placeholder="e.g. Full Stack Developer specializing in React and Node.js"
                            onChange={(e) => {
                                setParsedData({
                                    ...parsedData,
                                    personalInfo: {
                                        ...parsedData.personalInfo,
                                        tagline: e.target.value
                                    }
                                })
                            }}
                        />
                        <span className="absolute bottom-2 right-2 text-xs text-muted-foreground bg-background/80 px-1 rounded">
                            {(parsedData.personalInfo?.tagline || '').length}/200
                        </span>
                    </div>
                </div>

                {/* Social Links Editor */}
                <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-border">
                    <h4 className="font-medium mb-3 flex items-center gap-2">
                        <Globe className="h-4 w-4" />
                        Review Social Links
                    </h4>
                    <p className="text-sm text-muted-foreground mb-4">
                        Ensure your profile links are correct. Add missing URLs below.
                    </p>
                    <div className="space-y-3">
                        {parsedData.personalInfo?.socialLinks?.map((link: any, idx: number) => (
                            <div key={idx} className="flex flex-col sm:flex-row gap-2 sm:gap-3 sm:items-center">
                                <div className="text-sm font-medium capitalize sm:w-24 flex-shrink-0">
                                    {link.platform}
                                </div>
                                <input
                                    type="text"
                                    defaultValue={link.url || ''}
                                    placeholder={`https://${link.platform}.com/...`}
                                    className="flex-1 px-3 py-2 text-sm border rounded-md bg-background w-full"
                                    onChange={(e) => {
                                        const newLinks = [...parsedData.personalInfo.socialLinks]
                                        newLinks[idx].url = e.target.value
                                        setParsedData({
                                            ...parsedData,
                                            personalInfo: {
                                                ...parsedData.personalInfo,
                                                socialLinks: newLinks
                                            }
                                        })
                                    }}
                                />
                            </div>
                        ))}
                        {(!parsedData.personalInfo?.socialLinks || parsedData.personalInfo.socialLinks.length === 0) && (
                            <p className="text-sm text-yellow-600 dark:text-yellow-400 italic">
                                No social links found in resume. You can add them later in Studio.
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                    <Button onClick={handleSave} disabled={isSaving} className="flex-1 order-1 sm:order-none">
                        {isSaving ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Saving...
                            </>
                        ) : (
                            'Confirm & Save'
                        )}
                    </Button>
                    <Button variant="outline" onClick={() => setParsedData(null)} disabled={isSaving} className="order-2 sm:order-none sm:w-auto">
                        Cancel
                    </Button>
                </div>
            </div >
        )
    }

    return (
        <div className="w-full">
            <ProjectLinkPrompt
                isOpen={showLinkPrompt}
                projects={pendingData?.projects || []}
                onSave={handleLinkPromptSave}
                onSkip={handleLinkPromptSkip}
            />

            <div
                className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-colors ${isDragOver
                    ? 'border-primary bg-primary/5'
                    : 'border-muted-foreground/25 hover:border-primary/50'
                    }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <div className="flex flex-col items-center gap-4">
                    <div className="p-4 bg-muted rounded-full">
                        <Upload className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                        <p className="text-lg font-medium mb-1">
                            Drag & drop your resume
                        </p>
                        <p className="text-sm text-muted-foreground">
                            PDF or DOCX up to 5MB
                        </p>
                    </div>

                    <div className="relative">
                        <input
                            type="file"
                            accept=".pdf,.docx"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            onChange={handleFileChange}
                            disabled={isUploading}
                        />
                        <Button variant="outline" disabled={isUploading}>
                            Select File
                        </Button>
                    </div>
                </div>

                {file && (
                    <div className="absolute inset-0 bg-background/95 backdrop-blur-sm flex flex-col items-center justify-center p-6 rounded-xl">
                        <FileText className="h-12 w-12 text-primary mb-4" />
                        <div className="text-center space-y-3">
                            <p className="text-xs text-muted-foreground">
                                Uses 5 credits for AI parsing
                            </p>
                            <div className="flex gap-2">
                                <Button onClick={handleUpload} disabled={isUploading}>
                                    {isUploading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Analyzing...
                                        </>
                                    ) : (
                                        'Parse with AI'
                                    )}
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => setFile(null)}
                                    disabled={isUploading}
                                >
                                    <XIcon />
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {error && (
                <div className="mt-4 p-4 bg-destructive/10 text-destructive rounded-lg flex items-center gap-2">
                    <AlertCircle className="h-4 w-4" />
                    <p className="text-sm">{error}</p>
                </div>
            )}
        </div>
    )
}

function XIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4 w-4"
        >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
        </svg>
    )
}
