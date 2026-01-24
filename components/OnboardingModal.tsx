'use client'

import { useState, useRef } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Check, Sparkles, Gift, Zap, ArrowRight, Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

interface OnboardingModalProps {
    isOpen: boolean
    onOpenChange: (open: boolean) => void
    userName: string
}

export function OnboardingModal({ isOpen, onOpenChange, userName }: OnboardingModalProps) {
    const [step, setStep] = useState(1)
    const [referralCode, setReferralCode] = useState('')
    const [claiming, setClaiming] = useState(false)
    const [completing, setCompleting] = useState(false)
    const hasMarkedSeen = useRef(false)
    const router = useRouter()

    const handleNext = () => setStep(step + 1)

    // Claim Referral Code
    const handleClaimReferral = async () => {
        if (!referralCode) return
        setClaiming(true)
        try {
            const res = await fetch('/api/referrals/claim', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code: referralCode }),
            })
            const data = await res.json()
            if (data.success) {
                toast.success(data.message)
                handleNext()
            } else {
                toast.error(data.error)
            }
        } catch (e) {
            toast.error('Failed to claim referral')
        } finally {
            setClaiming(false)
        }
    }

    // Mark as seen silently (for dismissal)
    const markAsSeen = async () => {
        if (hasMarkedSeen.current) return
        hasMarkedSeen.current = true

        try {
            await fetch('/api/onboarding/complete', { method: 'POST' })
        } catch (e) {
            console.error('Failed to mark onboarding as seen:', e)
        }
    }

    // Complete Onboarding (for explicit completion)
    const handleComplete = async () => {
        setCompleting(true)
        await markAsSeen()
        toast.success("Welcome aboard! Let's build something great.")
        onOpenChange(false)
        setTimeout(() => router.refresh(), 150)
        setCompleting(false)
    }

    return (
        <Dialog open={isOpen} onOpenChange={(open) => {
            // If closing, mark as seen silently
            if (!open) {
                markAsSeen()
            }
            // Update parent state
            onOpenChange(open)
        }}>
            <DialogContent className="sm:max-w-md">
                {/* Step 1: Welcome */}
                {step === 1 && (
                    <>
                        <DialogHeader>
                            <DialogTitle className="text-2xl text-center">Welcome to Folium, {userName}! 🚀</DialogTitle>
                            <DialogDescription className="text-center">
                                Your AI-powered portfolio builder is ready. Here is what you can do:
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="flex items-start gap-3 p-3 bg-violet-50 dark:bg-violet-900/20 rounded-lg">
                                <Sparkles className="w-5 h-5 text-violet-500 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-sm">AI Resume Analysis</h4>
                                    <p className="text-xs text-muted-foreground">Get instant feedback and ATS scores for your resume.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                <Zap className="w-5 h-5 text-blue-500 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-sm">Instant Portfolio</h4>
                                    <p className="text-xs text-muted-foreground">Turn your resume into a stunning website in seconds.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                <Gift className="w-5 h-5 text-green-500 mt-1" />
                                <div>
                                    <h4 className="font-semibold text-sm">Earn Free Credits</h4>
                                    <p className="text-xs text-muted-foreground">Invite friends and get bonus AI credits for every signup.</p>
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button className="w-full" onClick={handleNext}>Let&apos;s Get Started</Button>
                        </DialogFooter>
                    </>
                )}

                {/* Step 2: Referral */}
                {step === 2 && (
                    <>
                        <DialogHeader>
                            <DialogTitle className="text-center">Have a Referral Code? 🎁</DialogTitle>
                            <DialogDescription className="text-center">
                                Enter a friend&apos;s code to unlock bonus credits instantly.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-6">
                            <input
                                type="text"
                                placeholder="Enter code (e.g. USER123)"
                                className="w-full p-3 text-center text-lg uppercase tracking-widest border rounded-md"
                                value={referralCode}
                                onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                            />
                        </div>
                        <DialogFooter className="flex-col gap-2 sm:gap-0">
                            <Button className="w-full mb-2" onClick={handleClaimReferral} disabled={!referralCode || claiming}>
                                {claiming ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Claim Bonus'}
                            </Button>
                            <Button variant="ghost" className="w-full" onClick={handleNext}>
                                Skip for now
                            </Button>
                        </DialogFooter>
                    </>
                )}

                {/* Step 3: Upsell */}
                {step === 3 && (
                    <>
                        <DialogHeader>
                            <DialogTitle className="text-center">Level Up Your Career ⚡</DialogTitle>
                            <DialogDescription className="text-center">
                                Unlock unlimited potential with our premium plans.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="py-4 space-y-4">
                            <Card className="bg-gradient-to-r from-violet-600 to-purple-600 text-white border-none">
                                <CardContent className="p-4 flex items-center justify-between">
                                    <div>
                                        <h4 className="font-bold text-lg">Lifetime Access</h4>
                                        <p className="text-purple-100 text-xs">Unlimited AI, All Templates, verified forever.</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="block font-bold text-xl">₹{process.env.NEXT_PUBLIC_PRICE_LIFETIME || '2999'}</span>
                                        <span className="text-xs opacity-80 decoration-slice line-through">₹9999</span>
                                    </div>
                                </CardContent>
                            </Card>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="p-3 border rounded-lg text-center">
                                    <h5 className="font-semibold">Starter Pack</h5>
                                    <p className="text-xs text-muted-foreground mb-2">10 Credits</p>
                                    <Button variant="outline" size="sm" className="w-full" onClick={() => router.push('/pricing')}>View</Button>
                                </div>
                                <div className="p-3 border rounded-lg text-center bg-violet-50 dark:bg-violet-900/10 border-violet-200">
                                    <h5 className="font-semibold text-violet-700 dark:text-violet-300">Pro Pack</h5>
                                    <p className="text-xs text-muted-foreground mb-2">100 Credits</p>
                                    <Button size="sm" className="w-full" onClick={() => router.push('/pricing')}>View</Button>
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button className="w-full" onClick={handleComplete} disabled={completing}>
                                {completing ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Go to Dashboard'}
                            </Button>
                        </DialogFooter>
                    </>
                )}
            </DialogContent>
        </Dialog>
    )
}
