/**
 * Skill Icon Utility
 * Maps skill names to icons from react-icons
 */

import {
    SiReact, SiNextdotjs, SiTypescript, SiJavascript, SiNodedotjs,
    SiPython, SiGo, SiRust,
    SiHtml5, SiCss3, SiTailwindcss, SiSass, SiBootstrap,
    SiMongodb, SiPostgresql, SiMysql, SiRedis, SiSqlite,
    SiDocker, SiKubernetes, SiAmazonwebservices, SiGooglecloud,
    SiFigma, SiAdobephotoshop, SiAdobeillustrator, SiSketch, SiCanva,
    SiGit, SiGithub, SiGitlab, SiJira,
    SiVuedotjs, SiAngular, SiSvelte, SiFlutter,
    SiGraphql, SiFirebase, SiSupabase, SiVercel, SiNetlify
} from 'react-icons/si'

// Fallback icons in case skill not matched
import {
    FiCode, FiDatabase, FiGlobe, FiLayers, FiTool,
    FiCpu, FiCloud, FiPackage, FiServer, FiTerminal,
    FiBox, FiFeather, FiZap, FiActivity, FiAirplay,
    FiMonitor, FiHash, FiCoffee
} from 'react-icons/fi'

import { IconType } from 'react-icons'

// Skill name to icon mapping (case-insensitive)
const skillIconMap: Record<string, IconType> = {
    // JavaScript Ecosystem
    'react': SiReact,
    'react.js': SiReact,
    'reactjs': SiReact,
    'next': SiNextdotjs,
    'next.js': SiNextdotjs,
    'nextjs': SiNextdotjs,
    'typescript': SiTypescript,
    'javascript': SiJavascript,
    'js': SiJavascript,
    'node': SiNodedotjs,
    'node.js': SiNodedotjs,
    'nodejs': SiNodedotjs,
    'vue': SiVuedotjs,
    'vue.js': SiVuedotjs,
    'vuejs': SiVuedotjs,
    'angular': SiAngular,
    'svelte': SiSvelte,

    // Backend Languages
    'python': SiPython,
    'go': SiGo,
    'golang': SiGo,
    'rust': SiRust,
    'java': FiCoffee, // Fallback for SiJava
    'c#': FiHash, // Fallback
    'csharp': FiHash, // Fallback

    // CSS Frameworks
    'html': SiHtml5,
    'html5': SiHtml5,
    'css': SiCss3,
    'css3': SiCss3,
    'tailwind': SiTailwindcss,
    'tailwindcss': SiTailwindcss,
    'sass': SiSass,
    'scss': SiSass,
    'bootstrap': SiBootstrap,

    // Databases
    'mongodb': SiMongodb,
    'mongo': SiMongodb,
    'postgresql': SiPostgresql,
    'postgres': SiPostgresql,
    'mysql': SiMysql,
    'redis': SiRedis,
    'sqlite': SiSqlite,

    // DevOps
    'docker': SiDocker,
    'kubernetes': SiKubernetes,
    'k8s': SiKubernetes,
    'aws': SiAmazonwebservices,
    'amazon web services': SiAmazonwebservices,
    'gcp': SiGooglecloud,
    'google cloud': SiGooglecloud,
    'azure': FiCloud, // Missing SiMicrosoftazure

    // Design
    'figma': SiFigma,
    'photoshop': SiAdobephotoshop,
    'illustrator': SiAdobeillustrator,
    'sketch': SiSketch,
    'canva': SiCanva,

    // Development Tools
    'git': SiGit,
    'github': SiGithub,
    'gitlab': SiGitlab,
    'vscode': FiCode, // Missing SiVisualstudiocode
    'visual studio code': FiCode, // Missing SiVisualstudiocode
    'jira': SiJira,

    // Mobile
    'flutter': SiFlutter,
    'react native': SiReact,
    'reactnative': SiReact,

    // Backend Services
    'graphql': SiGraphql,
    'firebase': SiFirebase,
    'supabase': SiSupabase,
    'vercel': SiVercel,
    'netlify': SiNetlify,
}

// Fallback icons array
const fallbackIcons: IconType[] = [
    FiCode, FiDatabase, FiGlobe, FiLayers, FiTool,
    FiCpu, FiCloud, FiPackage, FiServer, FiTerminal,
    FiBox, FiFeather, FiZap, FiActivity, FiAirplay
]

/**
 * Get icon for a skill name
 * Returns matched icon or a fallback
 */
export function getSkillIcon(skillName: string): IconType {
    const normalizedName = skillName.toLowerCase().trim()

    // Try to find exact match
    if (skillIconMap[normalizedName]) {
        return skillIconMap[normalizedName]
    }

    // Try to find partial match
    for (const key in skillIconMap) {
        if (normalizedName.includes(key) || key.includes(normalizedName)) {
            return skillIconMap[key]
        }
    }

    // Return deterministic fallback based on skill name
    const charSum = skillName.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0)
    const index = charSum % fallbackIcons.length
    return fallbackIcons[index]
}

/**
 * Get hex color for a simple-icons icon
 */
export function getIconColor(icon: any): string {
    return '#6366f1' // Default to indigo
}

/**
 * Render icon to SVG string for static export
 * Note: Requires ReactDOMServer which should be available in Next.js server context
 */
export function renderIconToSVG(icon: IconType, className: string = ''): string {
    try {
        // We need to import renderToStaticMarkup dynamically or assume it's available
        // Since this runs on server, we can try to use a simple SVG generation approach 
        // if we can't access ReactDOMServer, but for now let's return a placeholder
        // meant to be post-processed or simplified.

        // HOWEVER, a better approach for the export script (which runs in Node)
        // is to actually use ReactDOMServer.
        const ReactDOMServer = require('react-dom/server')
        const React = require('react')

        const element = React.createElement(icon, { className })
        return ReactDOMServer.renderToStaticMarkup(element)
    } catch (e) {
        console.error('Failed to render icon to SVG:', e)
        return ''
    }
}
