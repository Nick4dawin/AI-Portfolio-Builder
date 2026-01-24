'use client'

import { useState, useEffect } from 'react'
import { Coins, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { useAuth } from '@clerk/nextjs'
import { Button } from '@/components/ui/button'

export function CreditBadge() {
    const { userId } = useAuth()
    const [credits, setCredits] = useState<number | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (!userId) {
            setLoading(false)
            return
        }

        const fetchCredits = async () => {
            try {
                // We can use the profile endpoint or a dedicated light endpoint
                const res = await fetch('/api/portfolio/profile', { cache: 'no-store' })
                if (res.ok) {
                    const data = await res.json()
                    setCredits(data.credits)
                }
            } catch (error) {
                console.error('Failed to fetch credits')
            } finally {
                setLoading(false)
            }
        }

        fetchCredits()

        // Optional: Poll every 30s or listen to an event
        const interval = setInterval(fetchCredits, 30000)

        const handleUpdate = () => {
            fetchCredits()
        }
        window.addEventListener('credits-updated', handleUpdate)

        return () => {
            clearInterval(interval)
            window.removeEventListener('credits-updated', handleUpdate)
        }
    }, [userId])

    if (!userId || loading) return null

    return (
        <Link href="/pricing">
            <Button variant="outline" size="sm" className="gap-2 hidden sm:flex border-primary/20 hover:border-primary/50 transition-colors">
                <Coins className="w-4 h-4 text-yellow-500" />
                <span className="font-semibold">{credits ?? '-'}</span>
                <span className="text-xs text-muted-foreground font-normal">Credits</span>
            </Button>
        </Link>
    )
}
