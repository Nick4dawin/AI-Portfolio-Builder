/**
 * Modern Template
 * 
 * Contemporary design with glassmorphism
 * Theme: Purple, Teal, Dark
 */

import type { Template } from '@/lib/templates/types'
import { ModernHero } from './ModernHero'
import { ModernAbout, ModernExperience, ModernEducation, ModernSkills, ModernBlog } from './ModernSections'
import { ModernProjects } from './ModernProjects'
import { ModernNav } from './ModernNav'

export const modernTemplate: Template = {
    metadata: {
        id: 'modern',
        name: 'Modern',
        description: 'Contemporary and sleek design with glassmorphism effects and vibrant gradients',
        thumbnail: '/templates/modern-thumb.jpg',
        category: 'modern',
        preview: '/templates/modern-preview.jpg',
        colors: {
            primary: '#8b5cf6', // Purple
            secondary: '#14b8a6', // Teal
            accent: '#a78bfa', // Light Purple
            background: '#0f172a' // Dark Slate
        },
        features: [
            'Glassmorphism effects',
            'Vibrant gradient backgrounds',
            'Card-based layouts',
            'Modern typography',
            'Smooth animations'
        ]
    },
    components: {
        Nav: ModernNav,
        Hero: ModernHero,
        About: ModernAbout,
        Projects: ModernProjects,
        Experience: ModernExperience,
        Education: ModernEducation,
        Skills: ModernSkills,
        Blog: ModernBlog
    }
}

export {
    ModernHero,
    ModernAbout,
    ModernProjects,
    ModernExperience,
    ModernEducation,
    ModernSkills,
    ModernBlog,
    ModernNav
}
