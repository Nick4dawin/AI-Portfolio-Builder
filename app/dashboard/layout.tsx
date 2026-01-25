import { CreditBadge } from '@/components/CreditBadge'
import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import { FoliumLogo } from '@/components/FoliumLogo'
import { DashboardNav } from '@/components/DashboardNav'

export const dynamic = 'force-dynamic'

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <>
            <DashboardNav />
            {children}
        </>
    )
}
