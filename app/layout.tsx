import './globals.css'
// Force style refresh
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ClerkProvider } from '@/components/ClerkProvider'
import { Toaster } from 'sonner'

/**
 * Root Layout Component
 * 
 * The main layout wrapper for all pages
 * Configures:
 * - Font loading (Inter from Google Fonts)
 * - Global metadata
 * - Base HTML structure
 * - Site-wide navigation
 * 
 * This component wraps all pages in the application
 */

const inter = Inter({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-geist-sans',
    adjustFontFallback: false,
})

export const metadata: Metadata = {
    title: {
        default: 'AI Landing Builder | Create Beautiful Landing Pages',
        template: '%s | AI Landing Builder',
    },
    description: 'Build high-conversion landing pages with AI-powered tools and a modern CMS.',
    keywords: ['landing page builder', 'AI', 'CMS', 'Next.js', 'marketing'],
    authors: [{ name: 'AI Landing Builder' }],
    creator: 'AI Landing Builder',
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: 'https://ai-landing-builder.vercel.app',
        title: 'AI Landing Builder | Create Beautiful Landing Pages',
        description: 'Build high-conversion landing pages with AI-powered tools and a modern CMS.',
        siteName: 'AI Landing Builder',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'AI Landing Builder',
        description: 'Build high-conversion landing pages with AI-powered tools and a modern CMS.',
        creator: '@ailandingbuilder',
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <ClerkProvider>
            <html lang="en" className={inter.variable} suppressHydrationWarning>
                <body className="min-h-screen antialiased">
                    {children}
                    <Toaster position="top-right" richColors />
                </body>
            </html>
        </ClerkProvider>
    )
}
