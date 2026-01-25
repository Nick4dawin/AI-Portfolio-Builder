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
        name: 'Minimal',
        description: 'Clean, simple, and distraction-free design that puts your content first',
        thumbnail: '/templates/modern-thumb.jpg',
        category: 'minimal',
        preview: '/templates/modern-preview.jpg',
        colors: {
            primary: '#0f172a', // Slate 900
            secondary: '#64748b', // Slate 500
            accent: '#e2e8f0', // Slate 200
            background: '#ffffff'
        },
        features: [
            'Clean whitespace',
            'Monochrome palette',
            'Simple typography',
            'Focus on content',
            'Subtle interactions'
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
