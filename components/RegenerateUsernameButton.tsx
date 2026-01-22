'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { RefreshCw } from 'lucide-react'
import { useRouter } from 'next/navigation'

export function RegenerateUsernameButton() {
    const [loading, setLoading] = useState(false)
    const router = useRouter()

    const handleRegenerate = async () => {
        try {
            setLoading(true)
            const res = await fetch('/api/user/regenerate-username', { method: 'POST' })
            if (res.ok) {
                router.refresh()
            }
        } catch (error) {
            console.error('Failed to regenerate username', error)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4 mb-6 flex items-center justify-between gap-4">
            <div>
                <h4 className="font-semibold text-amber-800 dark:text-amber-200">Claim your personal URL</h4>
                <p className="text-sm text-amber-700 dark:text-amber-300">
                    Update your portfolio link to use your name instead of an ID.
                </p>
            </div>
            <Button
                onClick={handleRegenerate}
                disabled={loading}
                variant="outline"
                className="border-amber-300 hover:bg-amber-100 dark:border-amber-700 dark:hover:bg-amber-900/40 text-amber-900 dark:text-amber-100"
            >
                {loading ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : null}
                Update URL
            </Button>
        </div>
    )
}
