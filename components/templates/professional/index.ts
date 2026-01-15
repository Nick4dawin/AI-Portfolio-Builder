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
        name: 'Professional',
        description: 'Clean and corporate design perfect for traditional industries and formal presentations',
        thumbnail: '/templates/professional-thumb.jpg',
        category: 'professional',
        preview: '/templates/professional-preview.jpg',
        colors: {
            primary: '#1e3a8a', // Navy
            secondary: '#fbbf24', // Gold
            accent: '#f59e0b', // Amber
            background: '#ffffff'
        },
        features: [
            'Corporate color scheme',
            'Timeline-based experience',
            'Grid-based project showcase',
            'Categorized skills display',
            'Formal typography'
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
