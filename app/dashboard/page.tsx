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
import { DashboardWrapper } from '@/components/DashboardWrapper'
import { TiltCard } from '@/components/ui/TiltCard'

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

    // ... existing code ...
    const headersList = headers()
    const host = headersList.get('host') || 'localhost:3000'
    const protocol = process.env.NODE_ENV === 'development' ? 'http' : 'https'
    const baseUrl = `${protocol}://${host}`

    return (
        <div className="min-h-screen relative overflow-hidden bg-background">
            {/* Animated Background from Homepage */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 via-purple-600/5 to-blue-600/5 animate-gradient-xy pointer-events-none" />
            <div className="absolute inset-0 bg-[url('/assets/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] pointer-events-none opacity-50" />

            {/* Floating Blobs */}
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-blob pointer-events-none" />
            <div className="absolute top-40 -left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-blob animation-delay-2000 pointer-events-none" />

            {/* Onboarding Modal */}
            {(!mongoUser || !mongoUser.hasSeenOnboarding) && (
                <DashboardOnboarding userName={user?.firstName || 'User'} />
            )}

            <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-10 sm:py-20">
                <DashboardWrapper className="max-w-5xl mx-auto">
                    {/* Header */}
                    <div className="mb-12 text-center sm:text-left">
                        <h1 className="text-3xl sm:text-4xl font-bold mb-3 tracking-tight">
                            Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-purple-600">{user?.firstName || 'there'}!</span> 👋
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            Build your portfolio with AI-powered tools
                        </p>
                    </div>

                    {/* Quick Actions */}
                    {username.startsWith('user_') && (
                        <div className="mb-8">
                            <RegenerateUsernameButton />
                        </div>
                    )}

                    <div className="mb-12">
                        <DashboardCards hasProfile={hasProfile} />
                    </div>

                    {/* Quick Links */}
                    {hasProfile && (
                        <div className="mb-12 grid md:grid-cols-3 gap-6">
                            {/* Change Template */}
                            <TiltCard className="h-full">
                                <Link
                                    href="/dashboard/templates"
                                    className="block h-full bg-gradient-to-br from-purple-50/80 to-pink-50/80 dark:from-purple-950/20 dark:to-pink-950/20 p-6 rounded-2xl border border-purple-200/50 dark:border-purple-800/50 hover:border-purple-400/50 transition-all group backdrop-blur-sm"
                                >
                                    <div className="flex items-center gap-4 h-full">
                                        <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center flex-shrink-0 text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform">
                                            <Globe className="w-6 h-6" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-lg mb-1">Change Template</h3>
                                            <p className="text-sm text-muted-foreground">
                                                Select a different design for your portfolio
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </TiltCard>

                            {/* View Portfolio */}
                            <TiltCard className="h-full">
                                <Link
                                    href={`/${username}`}
                                    target="_blank"
                                    className="block h-full bg-gradient-to-br from-blue-50/80 to-cyan-50/80 dark:from-blue-950/20 dark:to-cyan-950/20 p-6 rounded-2xl border border-blue-200/50 dark:border-blue-800/50 hover:border-blue-400/50 transition-all group backdrop-blur-sm"
                                >
                                    <div className="flex items-center gap-4 h-full">
                                        <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center flex-shrink-0 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                                            <Globe className="w-6 h-6" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-lg mb-1">View Portfolio</h3>
                                            <p className="text-sm text-muted-foreground">
                                                See your live portfolio site
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </TiltCard>

                            {/* ATS Analysis */}
                            <TiltCard className="h-full">
                                <Link
                                    href="/dashboard/ats-analysis"
                                    className="block h-full bg-gradient-to-br from-green-50/80 to-emerald-50/80 dark:from-green-950/20 dark:to-emerald-950/20 p-6 rounded-2xl border border-green-200/50 dark:border-green-800/50 hover:border-green-400/50 transition-all group backdrop-blur-sm"
                                >
                                    <div className="flex items-center gap-4 h-full">
                                        <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center flex-shrink-0 text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform">
                                            <FileText className="w-6 h-6" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-semibold text-lg mb-1">ATS Analysis</h3>
                                            <p className="text-sm text-muted-foreground">
                                                Analyze your resume for ATS
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            </TiltCard>
                        </div>
                    )}

                    {/* Export Portfolio Section */}
                    {hasProfile && username && (
                        <div className="mb-12">
                            <TiltCard>
                                <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-3xl p-8 shadow-sm border border-primary/10">
                                    <div className="flex items-start gap-6 flex-col md:flex-row">
                                        <div className="p-4 bg-primary/10 rounded-2xl">
                                            <Download className="h-8 w-8 text-primary" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold mb-2">Export Your Portfolio</h3>
                                            <p className="text-muted-foreground mb-6 max-w-2xl">
                                                Download your complete portfolio as a static website ready for deployment to Netlify, Vercel, or any static hosting platform. Just unzip and upload!
                                            </p>
                                            <div className="flex gap-3 flex-wrap">
                                                <ExportButton username={username} />
                                                <CopyLinkButton url={`${baseUrl}/${username}`} />
                                                <Button asChild variant="secondary" className="bg-background/50 border hover:bg-background/80">
                                                    <Link href="/dashboard/resume">View PDF Resume</Link>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </TiltCard>
                        </div>
                    )}

                    {!hasProfile && (
                        <div className="bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-3xl p-10 shadow-sm border border-border/50 text-center">
                            <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Globe className="w-10 h-10 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Portfolio Not Yet Created</h3>
                            <p className="text-muted-foreground max-w-md mx-auto">
                                Upload your resume or start a chat to generate your first portfolio website. Use the tools above to get started!
                            </p>
                        </div>
                    )}

                    {/* Delete Portfolio Section - Only show if portfolio exists */}
                    {hasProfile && (
                        <div className="mt-12 opacity-80 hover:opacity-100 transition-opacity">
                            <DeletePortfolio />
                        </div>
                    )}
                </DashboardWrapper>
            </div>
        </div>
    )
}
