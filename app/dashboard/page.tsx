import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { headers } from 'next/headers'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, ExternalLink, Briefcase, GraduationCap, BookOpen, Lightbulb, Globe, Download, MessageSquare, Settings } from 'lucide-react'
import { ResumeUpload } from '@/components/ResumeUpload'
import { ExportButton } from '@/components/ExportButton'
import { CopyLinkButton } from '@/components/CopyLinkButton'
import { RegenerateUsernameButton } from '@/components/RegenerateUsernameButton'
import { ScoreBadge } from '@/components/ScoreBadge'
import { getUserPortfolio, getUserByClerkId } from '@/lib/portfolio-data'
import { DeletePortfolio } from '@/components/DeletePortfolio'
import { DashboardCards } from '@/components/DashboardCards'
import { connectDB } from '@/lib/mongodb'
import User from '@/lib/models/User'
import { DashboardOnboarding } from '@/components/DashboardOnboarding'

export const dynamic = 'force-dynamic'

export default async function DashboardPage() {
    const { userId } = await auth()

    if (!userId) {
        redirect('/sign-in')
    }

    const user = await currentUser()

    // Fallback username logic from Clerk
    let username = user?.username || user?.firstName?.toLowerCase() || 'user'

    // definitive lookup by Clerk ID to get actual Sanity username
    // This fixes the issue where the link shows 'firstname' but Sanity stored 'userid'
    try {
        const sanityUser = await getUserByClerkId(user?.id || '')
        if (sanityUser?.username?.current) {
            username = sanityUser.username.current
        }
    } catch (error) {
        console.error('Error fetching Sanity user:', error)
        // Continue with Clerk username if Sanity user not found
    }

    // Check if portfolio exists
    const portfolioData = await getUserPortfolio(username)
    // Stricter check: Must have a resume uploaded or manual entries to be considered "having a profile"
    const hasProfile = !!(portfolioData?.profile?.resumeUrl || (portfolioData?.projects?.length || 0) > 0 || portfolioData?.profile?.bio)

    // Fetch MongoDB User for Onboarding Status
    await connectDB()
    const mongoUser = await User.findOne({ clerkUserId: user?.id }).select('hasSeenOnboarding')

    const headersList = headers()
    const host = headersList.get('host') || 'localhost:3000'
    const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https'
    const baseUrl = `${protocol}://${host}`

    return (
        <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
            {/* Onboarding Modal */}
            {(!mongoUser || !mongoUser.hasSeenOnboarding) && (
                <DashboardOnboarding userName={user?.firstName || 'User'} />
            )}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="mb-12">
                        <h1 className="text-4xl font-bold mb-4">
                            Welcome back, {user?.firstName || 'there'}! 👋
                        </h1>
                        <p className="text-xl text-muted-foreground">
                            Build your portfolio with AI-powered tools
                        </p>
                    </div>

                    {/* Quick Actions */}
                    {username.startsWith('user_') && (
                        <RegenerateUsernameButton />
                    )}

                    <div className="mb-12">
                        <DashboardCards hasProfile={hasProfile} />
                    </div>

                    {/* Quick Links */}
                    {hasProfile && (
                        <div className="mb-12 grid md:grid-cols-3 gap-6">
                            {/* Change Template */}
                            <Link
                                href="/dashboard/templates"
                                className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 p-6 rounded-xl border-2 border-purple-200 dark:border-purple-800 hover:border-purple-400 transition-all group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <Globe className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-1">Change Template</h3>
                                        <p className="text-sm text-muted-foreground">
                                            Select a different design for your portfolio
                                        </p>
                                    </div>
                                </div>
                            </Link>

                            {/* View Portfolio */}
                            <Link
                                href={`/${username}`}
                                target="_blank"
                                className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 p-6 rounded-xl border-2 border-blue-200 dark:border-blue-800 hover:border-blue-400 transition-all group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <Globe className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-1">View Portfolio</h3>
                                        <p className="text-sm text-muted-foreground">
                                            See your live portfolio site
                                        </p>
                                    </div>
                                </div>
                            </Link>

                            {/* ATS Analysis */}
                            <Link
                                href="/dashboard/ats-analysis"
                                className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 p-6 rounded-xl border-2 border-green-200 dark:border-green-800 hover:border-green-400 transition-all group"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                                        <FileText className="w-6 h-6 text-white" />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-lg mb-1">ATS Analysis</h3>
                                        <p className="text-sm text-muted-foreground">
                                            Analyze your resume for ATS
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    )}

                    {/* Export Portfolio Section */}
                    {hasProfile && username && (
                        <div className="mb-12 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border-2 border-primary/20">
                            <div className="flex items-start gap-6">
                                <div className="p-4 bg-primary/10 rounded-2xl">
                                    <Download className="h-8 w-8 text-primary" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-2xl font-bold mb-2">Export Your Portfolio</h3>
                                    <p className="text-muted-foreground mb-6">
                                        Download your complete portfolio as a static website ready for deployment to Netlify, Vercel, or any static hosting platform. Just unzip and upload!
                                    </p>
                                    <div className="flex gap-3 flex-wrap">
                                        <ExportButton username={username} />
                                        <CopyLinkButton url={`${baseUrl}/${username}`} />
                                        <Button asChild variant="secondary">
                                            <Link href="/dashboard/resume">View PDF Resume</Link>
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Portfolio Link - Only show if profile exists */}
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                        <h3 className="text-xl font-bold mb-4">Your Portfolio</h3>

                        {hasProfile ? (
                            <>
                                <p className="text-muted-foreground mb-4">
                                    Your portfolio is live at:
                                </p>
                                <div className="flex items-center gap-4">
                                    <code className="flex-1 px-4 py-3 bg-muted rounded-lg font-mono text-sm block truncate">
                                        {baseUrl}/{username}
                                    </code>
                                    <Button asChild variant="default">
                                        <Link href={`/${username}`} target="_blank">
                                            View Portfolio
                                        </Link>
                                    </Button>
                                </div>
                            </>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-6 text-center space-y-4">
                                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                                    <Globe className="w-8 h-8 text-muted-foreground" />
                                </div>
                                <div>
                                    <p className="font-semibold text-lg">Portfolio Not Yet Created</p>
                                    <p className="text-muted-foreground max-w-md mx-auto">
                                        Upload your resume or start a chat to generate your portfolio website.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Delete Portfolio Section - Only show if portfolio exists */}
                    {hasProfile && (
                        <div className="mt-12">
                            <DeletePortfolio />
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
