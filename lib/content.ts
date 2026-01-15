/**
 * Content Utilities
 * 
 * Helper functions to fetch content from Payload CMS with fallback data
 */

import { Zap, Shield, Users, Palette, TrendingUp, Blocks, Sparkles, Smartphone, Search, BarChart } from 'lucide-react'

/**
 * Fallback content for homepage
 * Used when CMS is not available or content hasn't been created yet
 */
export const fallbackHomeContent = {
    hero: {
        blockType: 'hero' as const,
        headline: 'Build Beautiful Landing Pages in Minutes',
        subheadline: 'The AI-powered landing page builder that helps teams create high-conversion pages without code. Leverage our modern CMS and stunning templates to ship faster.',
        primaryCTA: {
            text: 'Start Building Free',
            link: '#get-started',
        },
        secondaryCTA: {
            text: 'View Examples',
            link: '#examples',
        },
        theme: 'gradient' as const,
    },
    features: {
        blockType: 'features' as const,
        heading: 'Everything You Need to Build Great Landing Pages',
        subheading: 'Our platform combines modern design, powerful CMS capabilities, and AI assistance to help you create pages that convert.',
        layout: 'grid-3' as const,
        features: [
            {
                icon: 'Zap',
                title: 'Lightning Fast',
                description: 'Built on Next.js for incredible performance. Your landing pages load instantly, improving SEO and conversion rates.',
            },
            {
                icon: 'Blocks',
                title: 'Flexible CMS',
                description: 'Payload CMS gives you complete control. Edit content easily without touching code.',
            },
            {
                icon: 'Sparkles',
                title: 'AI-Powered Copy',
                description: 'Get intelligent suggestions for headlines and CTAs that resonate with your audience.',
            },
            {
                icon: 'Palette',
                title: 'Beautiful Design',
                description: 'Modern, professional templates that look great on every device. No design skills required.',
            },
            {
                icon: 'TrendingUp',
                title: 'Conversion Optimized',
                description: 'Every section is designed for maximum conversion based on proven best practices.',
            },
            {
                icon: 'Shield',
                title: 'Enterprise Ready',
                description: 'Secure, scalable infrastructure that grows with your business. Deploy anywhere.',
            },
        ],
    },
    cta: {
        blockType: 'cta' as const,
        headline: 'Ready to Build Your Next Landing Page?',
        description: 'Join thousands of teams creating beautiful, high-converting landing pages.',
        buttonText: 'Start Building Now',
        buttonLink: '#get-started',
        theme: 'primary' as const,
    },
}

/**
 * Fallback content for pricing page
 */
export const fallbackPricingContent = {
    hero: {
        blockType: 'hero' as const,
        headline: 'Simple, Transparent Pricing',
        subheadline: 'Choose the perfect plan for your team. No hidden fees, cancel anytime.',
        primaryCTA: {
            text: 'Start Free Trial',
            link: '#get-started',
        },
        theme: 'gradient' as const,
    },
    pricing: {
        blockType: 'pricing' as const,
        heading: 'Choose Your Plan',
        subheading: 'All plans include unlimited landing pages and basic features',
        tiers: [
            {
                name: 'Starter',
                price: '$29',
                period: '/month',
                description: 'Perfect for small teams and side projects',
                features: [
                    { feature: 'Up to 5 landing pages' },
                    { feature: 'Basic analytics' },
                    { feature: 'Email support' },
                    { feature: 'Custom domains' },
                ],
                highlighted: false,
                ctaText: 'Start Free Trial',
                ctaLink: '#signup',
            },
            {
                name: 'Professional',
                price: '$99',
                period: '/month',
                description: 'For growing businesses and marketing teams',
                features: [
                    { feature: 'Unlimited landing pages' },
                    { feature: 'Advanced analytics' },
                    { feature: 'Priority support' },
                    { feature: 'Custom domains' },
                    { feature: 'A/B testing' },
                    { feature: 'Team collaboration' },
                ],
                highlighted: true,
                ctaText: 'Start Free Trial',
                ctaLink: '#signup',
            },
            {
                name: 'Enterprise',
                price: 'Custom',
                period: '',
                description: 'For large organizations with custom needs',
                features: [
                    { feature: 'Everything in Professional' },
                    { feature: 'Dedicated account manager' },
                    { feature: 'SLA guarantee' },
                    { feature: 'Custom integrations' },
                    { feature: 'White-label options' },
                    { feature: 'Advanced security' },
                ],
                highlighted: false,
                ctaText: 'Contact Sales',
                ctaLink: '#contact',
            },
        ],
    },
    cta: {
        blockType: 'cta' as const,
        headline: 'Start Building Today',
        description: '14-day free trial. No credit card required.',
        buttonText: 'Get Started Free',
        buttonLink: '#signup',
        theme: 'primary' as const,
    },
}

/**
 * Fetch content from Payload CMS with fallback
 */
export async function getPageContent(contentKey: 'home'): Promise<typeof fallbackHomeContent>
export async function getPageContent(contentKey: 'pricing'): Promise<typeof fallbackPricingContent>
export async function getPageContent(contentKey: 'home' | 'pricing') {
    // For now, always return fallback content
    // TODO: Implement CMS fetch with fallback

    if (contentKey === 'home') {
        return fallbackHomeContent
    }

    return fallbackPricingContent
}
