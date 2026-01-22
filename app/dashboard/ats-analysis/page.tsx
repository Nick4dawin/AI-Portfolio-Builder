'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card'
import { ArrowLeft, FileText, Upload, Sparkles, Loader2, BarChart3, AlertTriangle, CheckCircle2, XCircle } from 'lucide-react'
import Link from 'next/link'
import { toast } from 'sonner'
import { Progress } from '@/components/ui/progress'

interface ATSAnalysis {
    score: number
    breakdown: {
        completeness: number
        impact: number
        skills: number
        formatting: number
    }
    feedback: string[]
    keywords: {
        found: string[]
        missing: string[]
    }
}

export default function ATSAnalysisPage() {
    const [loading, setLoading] = useState(false)
    const [analysis, setAnalysis] = useState<ATSAnalysis | null>(null)
    const [mode, setMode] = useState<'select' | 'analyzing' | 'result'>('select')

    const analyzeCurrent = async () => {
        setLoading(true)
        setMode('analyzing')
        try {
            // Fetch current portfolio data essentially by converting it to text on client or sending a flag
            // Since our API expects text for 'current' mode or handles validation
            // Let's assume we fetch the portfolio from an API to stringify it OR we pass a flag to tell API to fetch

            // To be robust, let's fetch the local portfolio data and send it as text
            // But we don't have a direct "get all text" endpoint for client. 
            // Let's rely on the API doing the heavy lifting if we send type='current'

            const formData = new FormData()
            formData.append('type', 'current')

            // We need to pass the text content of the portfolio. 
            // Let's fetch the resume-ready data from our resume API endpoint?
            // Actually, let's look at `app/api/ats/analyze/route.ts` again.
            // It expects 'text' in body for 'current' mode.
            // So we need to fetch user data first.

            // Temporary solution: Fetch from /api/portfolio/profile, /api/portfolio/experience etc.
            // OR simpler: use the /api/resume/save endpoint which might return the structured data?

            // Let's fetch all relevant endpoints
            const [profileRes, expRes, eduRes, projectsRes, skillsRes] = await Promise.all([
                fetch('/api/portfolio/profile').then(r => r.json()),
                fetch('/api/portfolio/experience').then(r => r.json()),
                fetch('/api/portfolio/education').then(r => r.json()),
                fetch('/api/portfolio/projects').then(r => r.json()),
                fetch('/api/portfolio/skills').then(r => r.json())
            ])

            // Construct text representation
            const portfolioText = `
                Name: ${profileRes.firstName} ${profileRes.lastName}
                Email: ${profileRes.email}
                Bio: ${profileRes.bio}
                
                Experience:
                ${expRes.experiences?.map((e: any) => `${e.position} at ${e.company} (${e.startDate} - ${e.current ? 'Present' : e.endDate}): ${e.description}. Tech: ${e.technologies?.join(', ')}`).join('\n\n')}
                
                Education:
                ${eduRes.education?.map((e: any) => `${e.degree} in ${e.field} from ${e.institution}. ${e.description}`).join('\n\n')}
                
                Projects:
                ${projectsRes.projects?.map((p: any) => `${p.title}: ${p.shortDescription}. ${p.fullDescription}. Tech: ${p.technologies?.join(', ')}`).join('\n\n')}
                
                Skills:
                ${skillsRes.skills?.map((s: any) => s.name).join(', ')}
            `

            formData.append('text', portfolioText)

            const res = await fetch('/api/ats/analyze', {
                method: 'POST',
                body: formData
            })

            if (!res.ok) throw new Error('Analysis failed')

            const data = await res.json()
            setAnalysis(data)
            setMode('result')
            toast.success('Analysis complete')

        } catch (error) {
            console.error(error)
            toast.error('Failed to analyze portfolio')
            setMode('select')
        } finally {
            setLoading(false)
        }
    }

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        setLoading(true)
        setMode('analyzing')

        const formData = new FormData()
        formData.append('type', 'upload')
        formData.append('file', file)

        try {
            const res = await fetch('/api/ats/analyze', {
                method: 'POST',
                body: formData
            })

            if (!res.ok) throw new Error('Analysis failed')

            const data = await res.json()
            setAnalysis(data)
            setMode('result')
            toast.success('Analysis complete')

        } catch (error) {
            console.error(error)
            toast.error('Failed to analyze resume')
            setMode('select')
        } finally {
            setLoading(false)
        }
    }

    const getScoreColor = (score: number) => {
        if (score >= 80) return 'text-green-600 dark:text-green-400'
        if (score >= 60) return 'text-yellow-600 dark:text-yellow-400'
        return 'text-red-600 dark:text-red-400'
    }

    const getProgressColor = (score: number) => {
        if (score >= 80) return 'bg-green-600'
        if (score >= 60) return 'bg-yellow-600'
        return 'bg-red-600'
    }

    if (mode === 'analyzing') {
        return (
            <div className="container mx-auto py-8 px-4 max-w-4xl h-[60vh] flex flex-col items-center justify-center text-center">
                <div className="relative">
                    <div className="absolute inset-0 bg-purple-500/20 blur-xl rounded-full animate-pulse" />
                    <Sparkles className="w-16 h-16 text-purple-600 animate-bounce relative z-10" />
                </div>
                <h2 className="text-2xl font-bold mt-8 mb-2">Analyzing Resume</h2>
                <p className="text-muted-foreground max-w-md mx-auto mb-8">
                    Our AI is scanning your resume for ATS compatibility, keyword optimization, and impact...
                </p>
                <div className="w-64">
                    <Progress value={66} className="h-2 animate-pulse" />
                </div>
            </div>
        )
    }

    if (mode === 'result' && analysis) {
        return (
            <div className="container mx-auto py-8 px-4 max-w-5xl">
                <Link href="/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Score Card */}
                    <div className="md:col-span-1 space-y-6">
                        <Card className="overflow-hidden border-2 border-primary/10">
                            <CardHeader className="bg-muted/30 pb-4">
                                <CardTitle className="text-center">Overall ATS Score</CardTitle>
                            </CardHeader>
                            <CardContent className="pt-8 text-center">
                                <div className="relative inline-flex items-center justify-center">
                                    <svg className="w-40 h-40 transform -rotate-90">
                                        <circle
                                            className="text-muted"
                                            strokeWidth="12"
                                            stroke="currentColor"
                                            fill="transparent"
                                            r="70"
                                            cx="80"
                                            cy="80"
                                        />
                                        <circle
                                            className={getScoreColor(analysis.score).replace('text-', '')}
                                            strokeWidth="12"
                                            strokeDasharray={440}
                                            strokeDashoffset={440 - (440 * analysis.score) / 100}
                                            strokeLinecap="round"
                                            stroke="currentColor"
                                            fill="transparent"
                                            r="70"
                                            cx="80"
                                            cy="80"
                                        />
                                    </svg>
                                    <div className="absolute flex flex-col items-center">
                                        <span className={`text-5xl font-bold ${getScoreColor(analysis.score)}`}>
                                            {analysis.score}
                                        </span>
                                        <span className="text-sm text-muted-foreground font-medium mt-1">
                                            OUT OF 100
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-4 text-left">
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Completeness</span>
                                            <span className="font-medium">{analysis.breakdown.completeness}/30</span>
                                        </div>
                                        <Progress value={(analysis.breakdown.completeness / 30) * 100} className="h-2" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Impact & Results</span>
                                            <span className="font-medium">{analysis.breakdown.impact}/40</span>
                                        </div>
                                        <Progress value={(analysis.breakdown.impact / 40) * 100} className="h-2" />
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>Skills Match</span>
                                            <span className="font-medium">{analysis.breakdown.skills}/30</span>
                                        </div>
                                        <Progress value={(analysis.breakdown.skills / 30) * 100} className="h-2" />
                                    </div>
                                </div>
                            </CardContent>
                            <CardFooter className="bg-muted/30 justify-center pb-6">
                                <Button variant="outline" onClick={() => setMode('select')}>
                                    Analyze Another
                                </Button>
                            </CardFooter>
                        </Card>
                    </div>

                    {/* Feedback Column */}
                    <div className="md:col-span-2 space-y-6">
                        {/* Critical Feedback */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <AlertTriangle className="w-5 h-5 text-yellow-500" />
                                    Actionable Feedback
                                </CardTitle>
                                <CardDescription>Key improvements to boost your score</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {analysis.feedback.map((item, idx) => (
                                        <div key={idx} className="flex gap-3 p-3 rounded-lg bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/50">
                                            <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400 flex-shrink-0 mt-0.5" />
                                            <p className="text-sm text-orange-800 dark:text-orange-300">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Keyword Analysis */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <BarChart3 className="w-5 h-5 text-blue-500" />
                                    Keyword Analysis
                                </CardTitle>
                                <CardDescription>Detected keywords vs. suggested additions</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    <div>
                                        <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                                            <CheckCircle2 className="w-4 h-4 text-green-500" />
                                            Found Keywords
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {analysis.keywords.found.map((kw, i) => (
                                                <span key={i} className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded text-xs font-medium border border-green-200 dark:border-green-800">
                                                    {kw}
                                                </span>
                                            ))}
                                            {analysis.keywords.found.length === 0 && (
                                                <span className="text-sm text-muted-foreground italic">No strong keywords detected</span>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="text-sm font-semibold mb-2 flex items-center gap-2">
                                            <XCircle className="w-4 h-4 text-red-500" />
                                            Missing / Suggested
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {analysis.keywords.missing.map((kw, i) => (
                                                <span key={i} className="px-2 py-1 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded text-xs font-medium border border-red-200 dark:border-red-800">
                                                    {kw}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container mx-auto py-8 px-4 max-w-5xl">
            <div className="mb-8">
                <Link href="/dashboard" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary mb-4 transition-colors">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back to Dashboard
                </Link>
                <div className="flex items-center gap-3">
                    <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                        <FileText className="w-8 h-8 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold">ATS Resume Analysis</h1>
                        <p className="text-muted-foreground mt-1">
                            Check how well your resume performs against Applicant Tracking Systems
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-12">
                {/* Option 1: Current Portfolio */}
                <Card className="hover:border-primary/50 transition-all cursor-pointer group relative overflow-hidden" onClick={analyzeCurrent}>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardHeader>
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Sparkles className="w-6 h-6 text-primary" />
                        </div>
                        <CardTitle>Analyze Current Portfolio</CardTitle>
                        <CardDescription>
                            Generate a resume from your current dashboard data and analyze it.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                Uses your latest changes
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                Instant generation & check
                            </li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full group-hover:translate-x-1 transition-transform">
                            Check Portfolio &rarr;
                        </Button>
                    </CardFooter>
                </Card>

                {/* Option 2: Upload Resume */}
                <Card className="hover:border-primary/50 transition-all group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <CardHeader>
                        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <Upload className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                        </div>
                        <CardTitle>Upload Existing Resume</CardTitle>
                        <CardDescription>
                            Upload a PDF or DOCX file to get feedback on your current resume document.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                Checks formatting & layout
                            </li>
                            <li className="flex items-center gap-2">
                                <CheckCircle2 className="w-4 h-4 text-green-500" />
                                PDF / DOCX supported
                            </li>
                        </ul>
                    </CardContent>
                    <CardFooter>
                        <div className="relative w-full">
                            <input
                                type="file"
                                accept=".pdf,.docx"
                                onChange={handleFileUpload}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <Button variant="secondary" className="w-full">
                                Upload File &rarr;
                            </Button>
                        </div>
                    </CardFooter>
                </Card>
            </div>
        </div>
    )
}
