import { Navigation } from '@/components/Navigation'

/**
 * Layout for Main Landing Page
 * 
 * Wraps the main page with the default navigation
 */

export default function MainPageLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <>
            <Navigation />
            {children}
        </>
    )
}
