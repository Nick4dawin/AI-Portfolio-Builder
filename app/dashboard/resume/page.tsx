import { auth, currentUser } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'
import { getUserPortfolio, getUserByClerkId } from '@/lib/portfolio-data'
import { ResumePreview } from '@/components/ResumePreview'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Printer, Download } from 'lucide-react'
import Link from 'next/link'
import { PrintButton } from '@/components/PrintButton'

export default async function ResumePage() {
    const { userId } = await auth()
    if (!userId) redirect('/sign-in')

    const user = await currentUser()
    let username = user?.username || user?.firstName?.toLowerCase() || 'user'

    // Resolve username
    try {
        const sanityUser = await getUserByClerkId(userId)
        if (sanityUser?.username?.current) {
            username = sanityUser.username.current
        }
    } catch { }

    const portfolioData = await getUserPortfolio(username)

    if (!portfolioData) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <p>No portfolio data found. Please create your profile first.</p>
                <Button asChild><Link href="/dashboard">Go to Dashboard</Link></Button>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 pb-20">
            {/* Toolbar - Hidden when printing */}
            <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10 print:hidden">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" asChild>
                            <Link href="/dashboard" className="flex items-center gap-2">
                                <ArrowLeft className="w-4 h-4" />
                                Back to Dashboard
                            </Link>
                        </Button>
                        <h1 className="text-lg font-semibold hidden md:block">Resume Preview</h1>
                    </div>

                    <div className="flex items-center gap-2">
                        <PrintButton />
                    </div>
                </div>
            </div>

            {/* Resume Content */}
            <div className="container mx-auto px-4 py-8 print:p-0 print:m-0 print:w-full">
                <ResumePreview data={portfolioData as any} />

                <p className="text-center text-sm text-gray-500 mt-8 print:hidden">
                    Tip: For best results, enable "Background graphics" in print settings and minimize margins.
                </p>
            </div>
        </div>
    )
}
