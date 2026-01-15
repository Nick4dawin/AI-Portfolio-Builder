import { HeroSection, type HeroSectionProps } from './sections/HeroSection'
import { FeaturesSection, type FeaturesSectionProps } from './sections/FeaturesSection'
import { PricingSection, type PricingSectionProps } from './sections/PricingSection'
import { TestimonialsSection, type TestimonialsSectionProps } from './sections/TestimonialsSection'
import { CTASection, type CTASectionProps } from './sections/CTASection'

/**
 * Section Renderer Component
 * 
 * Maps CMS block types to their corresponding React components
 * Provides type-safe rendering of dynamic page sections
 * 
 * This is the core of the dynamic page building system:
 * 1. Receives an array of sections from Payload CMS
 * 2. Maps each section's blockType to the correct component
 * 3. Passes the section data as props
 * 4. Renders sections in order
 * 
 * @param sections - Array of section blocks from Payload CMS
 */

type Section =
    | ({ blockType: 'hero' } & HeroSectionProps)
    | ({ blockType: 'features' } & FeaturesSectionProps)
    | ({ blockType: 'pricing' } & PricingSectionProps)
    | ({ blockType: 'testimonials' } & TestimonialsSectionProps)
    | ({ blockType: 'cta' } & CTASectionProps)

interface SectionRendererProps {
    sections: Section[]
}

export function SectionRenderer({ sections }: SectionRendererProps) {
    if (!sections || sections.length === 0) {
        return null
    }

    return (
        <>
            {sections.map((section, index) => {
                const key = `${section.blockType}-${index}`

                switch (section.blockType) {
                    case 'hero':
                        return <HeroSection key={key} {...section} />

                    case 'features':
                        return <FeaturesSection key={key} {...section} />

                    case 'pricing':
                        return <PricingSection key={key} {...section} />

                    case 'testimonials':
                        return <TestimonialsSection key={key} {...section} />

                    case 'cta':
                        return <CTASection key={key} {...section} />

                    default:
                        // Log unknown block types in development
                        if (process.env.NODE_ENV === 'development') {
                            console.warn('Unknown block type:', (section as any).blockType)
                        }
                        return null
                }
            })}
        </>
    )
}
