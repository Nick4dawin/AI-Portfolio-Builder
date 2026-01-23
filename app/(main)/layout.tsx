import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'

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
        <div className="flex flex-col min-h-screen">
            <Navigation />
            <main className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    )
}
