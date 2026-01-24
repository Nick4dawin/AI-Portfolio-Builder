'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Check, Loader2, Copy, Sparkles, Gift } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth, useUser } from '@clerk/nextjs'
import Script from 'next/script'
import Link from 'next/link'

declare global {
    interface Window {
        Razorpay: any
    }
}

export default function PricingPage() {
    const { isLoaded, userId } = useAuth()
    const { user: clerkUser } = useUser()
    const [loading, setLoading] = useState(false)
    const [coupon, setCoupon] = useState('')
    const [referralLink, setReferralLink] = useState('')
    const [referralCode, setReferralCode] = useState('')
    const [inputReferral, setInputReferral] = useState('')
    const [claiming, setClaiming] = useState(false)

    // Prices (should match env)
    const PLANS = [
        {
            id: 'credits_10',
            name: 'Starter Pack',
            credits: 10,
            price: Number(process.env.NEXT_PUBLIC_PRICE_CREDITS_10) || 49,
            features: ['10 AI Credits', 'Basic Resume Analysis', 'Valid for 30 days'],
        },
        {
            id: 'credits_100',
            name: 'Pro Pack',
            credits: 100,
            price: Number(process.env.NEXT_PUBLIC_PRICE_CREDITS_100) || 399,
            features: ['100 AI Credits', 'Deep ATS Analysis', 'AI Cover Letters', 'Priority Support'],
            popular: true,
        },
        {
            id: 'credits_1000',
            name: 'Power User',
            credits: 1000,
            price: Number(process.env.NEXT_PUBLIC_PRICE_CREDITS_1000) || 2999,
            features: ['1000 AI Credits', 'Access to Beta Features', 'Direct Dev Support', 'Unlimited Validity'],
        },
    ]

    const LIFETIME_PRICE = Number(process.env.NEXT_PUBLIC_PRICE_LIFETIME) || 2999

    useEffect(() => {
        // Fetch User's Referral Code
        const fetchReferral = async () => {
            if (!userId) return
            try {
                const res = await fetch('/api/portfolio/profile')
                const data = await res.json()
                if (data.referralCode) {
                    setReferralCode(data.referralCode)
                    setReferralLink(`${window.location.origin}/sign-up?ref=${data.referralCode}`)
                }
            } catch (e) {
                console.error('Failed to fetch profile', e)
            }
        }
        fetchReferral()
    }, [userId])

    const handlePurchase = async (itemId: string) => {
        if (!userId) {
            toast.error('Please sign in to purchase')
            return
        }

        setLoading(true)
        try {
            // Create Order
            const res = await fetch('/api/payments/create-order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ itemId, couponCode: coupon }),
            })
            const data = await res.json()

            if (data.error) {
                toast.error(data.error)
                setLoading(false)
                return
            }

            if (data.free) {
                // Trigger credit update
                window.dispatchEvent(new Event('credits-updated'))
                toast.success(data.message)
                setLoading(false)
                return
            }

            // Open Razorpay
            const options = {
                key: data.keyId,
                amount: data.amount,
                currency: data.currency,
                name: 'Folium AI Builder',
                description: ITEM_NAMES[itemId] || 'Purchase',
                order_id: data.id,
                handler: async function (response: any) {
                    // Verify Payment
                    const verifyRes = await fetch('/api/payments/verify', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            ...response,
                            itemId,
                            couponCode: coupon,
                        }),
                    })
                    const verifyData = await verifyRes.json()
                    if (verifyData.success) {
                        toast.success('Payment successful! Credits/Plan added.')
                    } else {
                        toast.error('Payment verification failed')
                    }
                    setLoading(false)
                },
                prefill: {
                    name: clerkUser?.fullName || '',
                    email: clerkUser?.emailAddresses[0]?.emailAddress || '',
                },
                theme: {
                    color: '#8b5cf6',
                },
            }

            const rzp = new window.Razorpay(options)
            rzp.open()
            rzp.on('payment.failed', function (response: any) {
                toast.error(response.error.description)
                setLoading(false)
            })

        } catch (error) {
            console.error(error)
            toast.error('Something went wrong')
            setLoading(false)
        }
    }

    const claimReferral = async () => {
        if (!inputReferral) return
        setClaiming(true)
        try {
            const res = await fetch('/api/referrals/claim', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code: inputReferral }),
            })
            const data = await res.json()
            if (data.success) {
                toast.success(data.message)
                setInputReferral('')
            } else {
                toast.error(data.error)
            }
        } catch (e) {
            toast.error('Failed to claim referral')
        } finally {
            setClaiming(false)
        }
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(referralLink || referralCode)
        toast.success('Referral link copied!')
    }

    const ITEM_NAMES: Record<string, string> = {
        credits_10: '10 Credits Starter Pack',
        credits_100: '100 Credits Pro Pack',
        credits_1000: '1000 Credits Power User',
        lifetime: 'Lifetime Access',
    }

    return (
        <div className="container mx-auto py-16 px-4">
            <Script src="https://checkout.razorpay.com/v1/checkout.js" />

            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold mb-4">Simple, Transparent Pricing</h1>
                <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                    Pay only for what you use with our credit packs, or get lifetime access for unlimited potential.
                </p>
            </div>

            {/* Coupon Code Input */}
            <div className="max-w-md mx-auto mb-10">
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Have a coupon code?"
                        className="flex-1 p-2 bg-background border rounded text-sm"
                        value={coupon}
                        onChange={(e) => setCoupon(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && coupon) {
                                handlePurchase('') // Empty itemId triggers code-only flow
                            }
                        }}
                    />
                    <Button
                        variant="secondary"
                        onClick={() => handlePurchase('')} // Empty itemId triggers code-only flow
                        disabled={loading || !coupon}
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Redeem'}
                    </Button>
                </div>
                <p className="text-xs text-center text-muted-foreground mt-2">
                    Enter your code to instantly verify and activate your plan.
                </p>
            </div>

            {/* Credit Packs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto">
                {PLANS.map((plan) => (
                    <Card key={plan.id} className={`relative flex flex-col ${plan.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
                        {plan.popular && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-medium">
                                Most Popular
                            </div>
                        )}
                        <CardHeader>
                            <CardTitle className="text-xl">{plan.name}</CardTitle>
                            <CardDescription>{plan.credits} Credits</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <div className="text-3xl font-bold mb-6">
                                ₹{plan.price}
                            </div>
                            <ul className="space-y-3">
                                {plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Check className="w-4 h-4 text-green-500" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" onClick={() => handlePurchase(plan.id)} disabled={loading}>
                                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Buy Now'}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            {/* Lifetime Deal */}
            <Card className="max-w-4xl mx-auto bg-gradient-to-r from-violet-600/10 to-purple-600/10 border-primary/20 mb-16">
                <div className="grid md:grid-cols-2 gap-8 p-8 items-center">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                            <Sparkles className="w-4 h-4" />
                            Lifetime Deal
                        </div>
                        <h2 className="text-3xl font-bold mb-4">Get Unlimited Access</h2>
                        <p className="text-muted-foreground mb-6">
                            One-time payment. No subscriptions. Get access to all premium templates, unlimited AI credits for analysis (fair use), and all future updates.
                        </p>
                        <ul className="space-y-3 mb-8">
                            <li className="flex items-center gap-2">
                                <Check className="w-5 h-5 text-primary" />
                                Unlimited AI Credits (Fair Use)
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="w-5 h-5 text-primary" />
                                All Premium Templates Unlocked
                            </li>
                            <li className="flex items-center gap-2">
                                <Check className="w-5 h-5 text-primary" />
                                Priority Support & Future Features
                            </li>
                        </ul>
                        <Button size="lg" className="w-full sm:w-auto" onClick={() => handlePurchase('lifetime')} disabled={loading}>
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : `Get Lifetime Access for ₹${LIFETIME_PRICE}`}
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Referrals Section */}
            <div className="max-w-3xl mx-auto text-center" id="referrals">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 mb-6">
                    <Gift className="w-8 h-8 text-green-600 dark:text-green-400" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Earn Free Credits</h2>
                <p className="text-muted-foreground mb-8">
                    Invite friends to Folium. You both get {process.env.NEXT_PUBLIC_REFERRAL_BONUS || 10} credits when they join!
                </p>

                <div className="grid gap-6 md:grid-cols-2 text-left">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Your Referral Link</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex gap-2">
                                <div className="flex-1 p-2 bg-muted rounded border font-mono text-sm truncate">
                                    {referralLink || 'Sign in to generate link'}
                                </div>
                                <Button size="icon" variant="outline" onClick={copyToClipboard} disabled={!referralLink}>
                                    <Copy className="w-4 h-4" />
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">
                                Code: <span className="font-mono font-bold text-primary">{referralCode}</span>
                            </p>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle className="text-lg">Have a Code?</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    placeholder="Enter referral code"
                                    className="flex-1 p-2 bg-background border rounded text-sm uppercase"
                                    value={inputReferral}
                                    onChange={(e) => setInputReferral(e.target.value.toUpperCase())}
                                />
                                <Button onClick={claimReferral} disabled={claiming || !inputReferral}>
                                    {claiming ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Claim'}
                                </Button>
                            </div>
                            <p className="text-xs text-muted-foreground mt-2">
                                Use a friend's code to get {process.env.NEXT_PUBLIC_REFERRAL_BONUS || 10} bonus credits.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
