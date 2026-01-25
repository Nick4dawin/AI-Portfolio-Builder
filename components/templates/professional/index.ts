/**
 * Professional Template
 * 
 * Clean, corporate design with traditional layouts
 * Theme: Navy, White, Gold
 */

import type { Template } from '@/lib/templates/types'
import { ProfessionalHero } from './ProfessionalHero'
import { ProfessionalAbout } from './ProfessionalAbout'
import { ProfessionalProjects } from './ProfessionalProjects'
import { ProfessionalExperience } from './ProfessionalExperience'
import { ProfessionalEducation } from './ProfessionalEducation'
import { ProfessionalSkills } from './ProfessionalSkills'
import { ProfessionalBlog } from './ProfessionalBlog'

import { ProfessionalNav } from './ProfessionalNav'

export const professionalTemplate: Template = {
    metadata: {
        id: 'professional',
        name: 'Creative',
        description: 'Bold and experimental design perfect for portfolios that need to stand out',
        thumbnail: '/templates/professional-thumb.jpg',
        category: 'creative',
        preview: '/templates/professional-preview.jpg',
        colors: {
            primary: '#ec4899', // Pink
            secondary: '#06b6d4', // Cyan
            accent: '#f59e0b', // Amber (kept)
            background: '#ffffff'
        },
        features: [
            'Bold color scheme',
            'Artistic layouts',
            'Visual storytelling',
            'Dynamic typography',
            'Interactive elements'
        ]
    },
    components: {
        Nav: ProfessionalNav,
        Hero: ProfessionalHero,
        About: ProfessionalAbout,
        Projects: ProfessionalProjects,
        Experience: ProfessionalExperience,
        Education: ProfessionalEducation,
        Skills: ProfessionalSkills,
        Blog: ProfessionalBlog
    }
}

// Export individual components for standalone use
export {
    ProfessionalHero,
    ProfessionalAbout,
    ProfessionalProjects,
    ProfessionalExperience,
    ProfessionalEducation,
    ProfessionalSkills,
    ProfessionalBlog
}
