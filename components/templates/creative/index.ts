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
        name: 'Creative',
        description: 'Bold and experimental design with neon cyberpunk aesthetic and heavy animations',
        thumbnail: '/templates/creative-thumb.jpg',
        category: 'creative',
        preview: '/templates/creative-preview.jpg',
        colors: {
            primary: '#ec4899', // Pink
            secondary: '#06b6d4', // Cyan
            accent: '#a855f7', // Purple
            background: '#000000' // Black
        },
        features: [
            'Neon cyberpunk aesthetic',
            'Bold gradient backgrounds',
            'Heavy animations',
            'Experimental layouts',
            'Glitch effects'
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
