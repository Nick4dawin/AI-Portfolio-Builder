'use client'

import { useState } from 'react'
import { OnboardingModal } from './OnboardingModal'

export function DashboardOnboarding({ userName }: { userName: string }) {
    const [isOpen, setIsOpen] = useState(true)

    return <OnboardingModal isOpen={isOpen} onOpenChange={setIsOpen} userName={userName} />
}
