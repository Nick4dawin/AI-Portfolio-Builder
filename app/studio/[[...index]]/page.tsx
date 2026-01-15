'use client'

import dynamic from 'next/dynamic'
import { useAuth } from '@clerk/nextjs'
import { useEffect } from 'react'
import { setCurrentClerkUserId } from '@/sanity/lib/documentFiltering'

/**
 * Sanity Studio Route
 * 
 * Access at /studio to manage all portfolio content
 * Dynamically imported with SSR disabled to ensure client-only rendering
 */
const NextStudio = dynamic(
    () => import('next-sanity/studio').then((mod) => mod.NextStudio),
    { ssr: false }
)

export default function StudioPage() {
    const { userId, isLoaded } = useAuth()
    const config = require('@/sanity.config').default

    // Inject Clerk user ID into Sanity context
    useEffect(() => {
        if (isLoaded) {
            setCurrentClerkUserId(userId || null)
        }
    }, [userId, isLoaded])

    // Don't render Studio until auth is loaded
    if (!isLoaded) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <p>Loading Studio...</p>
                </div>
            </div>
        )
    }

    return <NextStudio config={config} />
}
