/**
 * Creative Template
 * 
 * Bold, experimental cyberpunk design
 * Theme: Neon Pink, Cyan, Black
 */

import type { Template } from '@/lib/templates/types'
import { CreativeHero } from './CreativeHero'
import { CreativeAbout, CreativeProjects, CreativeExperience, CreativeEducation, CreativeSkills, CreativeBlog } from './CreativeSections'

import { CreativeNav } from './CreativeNav'

export const creativeTemplate: Template = {
    metadata: {
        id: 'creative',
        name: 'Neon',
        description: 'High-contrast cyberpunk aesthetic with glowing elements and dark mode default',
        thumbnail: '/templates/creative-thumb.jpg',
        category: 'neon',
        preview: '/templates/creative-preview.jpg',
        colors: {
            primary: '#00ff00', // Neon Green
            secondary: '#ff00ff', // Neon Pink
            accent: '#00ffff', // Cyan
            background: '#000000'
        },
        features: [
            'Neon glow effects',
            'Dark mode first',
            'Cyberpunk typography',
            'High contrast',
            'Glitch animations'
        ]
    },
    components: {
        Nav: CreativeNav,
        Hero: CreativeHero,
        About: CreativeAbout,
        Projects: CreativeProjects,
        Experience: CreativeExperience,
        Education: CreativeEducation,
        Skills: CreativeSkills,
        Blog: CreativeBlog
    }
}

export {
    CreativeHero,
    CreativeAbout,
    CreativeProjects,
    CreativeExperience,
    CreativeEducation,
    CreativeSkills,
    CreativeBlog
}
