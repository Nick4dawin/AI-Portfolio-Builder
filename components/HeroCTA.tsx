'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'
import { useAuth } from '@clerk/nextjs'

export function HeroCTA() {
    const { isSignedIn } = useAuth()

    if (isSignedIn) {
        return (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="group shadow-lg hover:shadow-xl transition-shadow">
                    <Link href="/dashboard">
                        Go to Dashboard
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="group shadow-lg hover:shadow-xl transition-shadow">
                <Link href="/sign-up">
                    Get Started Free
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="shadow-md hover:shadow-lg transition-shadow">
                <Link href="/sign-in">
                    Sign In
                </Link>
            </Button>
        </div>
    )
}
