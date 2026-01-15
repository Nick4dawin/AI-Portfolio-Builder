import { Navigation } from '@/components/Navigation'
import { getUserPortfolio } from '@/lib/sanity'

/**
 * Layout for User Portfolios
 * 
 * Wraps all [username] routes with navigation
 */

export default async function UserLayout({
    children,
    params,
}: {
    children: React.ReactNode
    params: { username: string }
}) {
    // Fetch profile to get the display name and portfolio data
    // We might still need data for metadata later, but for now we just pass children

    return (
        <>
            {children}
        </>
    )
}
