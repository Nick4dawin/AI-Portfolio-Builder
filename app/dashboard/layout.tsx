import { CreditBadge } from '@/components/CreditBadge'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import Image from 'next/image'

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
                            <Image
                                src="/assets/Folium_Logo_Full.svg"
                                alt="Folium"
                                width={100}
                                height={40}
                                className="h-8 w-auto"
                                priority
                            />
                        </Link>
                        <div className="flex items-center gap-4">
                            <CreditBadge />
                            <UserButton afterSignOutUrl="/" />
                        </div>
                    </div>
                </div>
            </nav>
            {children}
        </>
    )
}
