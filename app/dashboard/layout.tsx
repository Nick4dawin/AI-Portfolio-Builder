import { Navigation } from '@/components/Navigation'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <>
            <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <Link href="/dashboard">
                            <img src="/assets/Folium_Logo_Full.svg" alt="Folium" className="h-8 w-auto" />
                        </Link>
                        <UserButton afterSignOutUrl="/" />
                    </div>
                </div>
            </nav>
            {children}
        </>
    )
}
