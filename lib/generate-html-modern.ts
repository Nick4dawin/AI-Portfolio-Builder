/**
 * Modern Template Static HTML Generator
 * 
 * Generates static HTML that matches the Modern React template design
 * Dark theme with purple/teal gradients, glassmorphism, and modern aesthetics
 */

import { escapeHtml } from './export-utils'
import { getSkillIcon, renderIconToSVG } from './skill-icons'

interface ImageMap {
    [url: string]: string
}

export function generateModernHTML(username: string, portfolioData: any, imageMap: ImageMap): string {
    const profile = portfolioData.profile
    const projects = portfolioData.projects || []
    const experience = portfolioData.experience || []
    const education = portfolioData.education || []
    const skills = portfolioData.skills || []
    const posts = portfolioData.posts || []

    const displayName = profile?.fullName || profile?.user?.displayName || username
    const tagline = profile?.tagline || profile?.bio?.substring(0, 100) || ''
    const bio = profile?.bio || ''
    const avatar = profile?.avatar?.asset?.url ? imageMap[profile.avatar.asset.url] || profile.avatar.asset.url : null
    const socialLinks = profile?.socialLinks || []

    return `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(displayName)} - Portfolio</title>
    <meta name="description" content="${escapeHtml(tagline)}">
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        @keyframes gradient-shift {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
        }
        .glass {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(10px);
            border: 1px solid rgba(139, 92, 246, 0.2);
        }
        .glass-nav {
            background: rgba(15, 23, 42, 0.8);
            backdrop-filter: blur(12px);
            border-bottom: 1px solid rgba(139, 92, 246, 0.2);
        }
        .gradient-text {
            background: linear-gradient(to right, rgb(192, 132, 252), rgb(94, 234, 212));
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
        }
    </style>
</head>
<body class="bg-slate-950 text-white">
    <!-- Navigation -->
    <nav class="fixed top-0 left-0 right-0 z-50 transition-all duration-300 glass-nav">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <a href="#" class="text-xl font-bold gradient-text hover:opacity-80 transition-opacity">
                    ${escapeHtml(displayName)}'s Portfolio
                </a>
                <div class="hidden md:flex items-center gap-8">
                    <a href="#projects" class="text-slate-300 hover:text-teal-400 transition-colors font-medium">Projects</a>
                    <a href="#experience" class="text-slate-300 hover:text-teal-400 transition-colors font-medium">Experience</a>
                    <a href="#education" class="text-slate-300 hover:text-teal-400 transition-colors font-medium">Education</a>
                    <a href="#skills" class="text-slate-300 hover:text-teal-400 transition-colors font-medium">Skills</a>
                    ${posts.length > 0 ? `<a href="#blog" class="text-slate-300 hover:text-teal-400 transition-colors font-medium">Blog</a>` : ''}
                </div>
            </div>
        </div>
    </nav>

    <section class="min-h-screen relative overflow-hidden flex items-center pt-16" style="background: linear-gradient(135deg, rgb(15, 23, 42) 0%, rgb(88, 28, 135) 50%, rgb(15, 23, 42) 100%);">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="max-w-5xl mx-auto text-center">
                <div class="mb-8 flex justify-center">
                    ${avatar
            ? `<div class="relative w-32 h-32 rounded-full overflow-hidden border-4 shadow-2xl" style="border-color: rgba(168, 85, 247, 0.5);">
                            <img src="${avatar}" alt="${escapeHtml(displayName)}" class="w-full h-full object-cover">
                           </div>`
            : `<div class="w-32 h-32 rounded-full flex items-center justify-center text-5xl font-bold border-4 shadow-2xl" style="background: linear-gradient(135deg, rgb(168, 85, 247), rgb(20, 184, 166)); border-color: rgba(168, 85, 247, 0.5);">
                            ${escapeHtml(displayName.charAt(0))}
                           </div>`
        }
                </div>
                <h1 class="text-6xl sm:text-7xl md:text-8xl font-bold mb-6 gradient-text">${escapeHtml(displayName)}</h1>
                <p class="text-2xl sm:text-3xl mb-6 font-light" style="color: rgb(153, 246, 228);">${escapeHtml(tagline)}</p>
                ${bio ? `<p class="text-lg max-w-2xl mx-auto mb-8 leading-relaxed" style="color: rgb(203, 213, 225);">${escapeHtml(bio)}</p>` : ''}
                
                ${socialLinks.length > 0 ? `
                <div class="flex flex-wrap justify-center gap-4 mt-8">
                    ${socialLinks.map((link: any) => `
                    <a href="${escapeHtml(link.url)}" target="_blank" class="px-6 py-3 rounded-full glass hover:bg-white/10 transition-colors text-white font-medium">
                        ${escapeHtml(link.platform)}
                    </a>
                    `).join('')}
                </div>
                ` : ''}
            </div>
        </div>
    </section>

    ${generateModernProjects(projects, imageMap)}
    ${generateModernExperience(experience, imageMap)}
    ${generateModernEducation(education, imageMap)}
    ${generateModernSkills(skills)}
    ${generateModernBlog(posts, imageMap)}

    <footer class="py-12 px-4 sm:px-6 lg:px-8" style="background: rgba(15, 23, 42, 0.3); border-top: 1px solid rgba(168, 85, 247, 0.2);">
        <div class="container mx-auto text-center">
            <p style="color: rgb(148, 163, 184);">© ${new Date().getFullYear()} ${escapeHtml(displayName)}. All rights reserved.</p>
            <p class="text-sm mt-2" style="color: rgb(100, 116, 139);">Built with Portfolio Builder</p>
        </div>
    </footer>
</body>
</html>`.trim()
}

function generateModernProjects(projects: any[], imageMap: ImageMap): string {
    if (projects.length === 0) return ''

    return `
    <section id="projects" class="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div class="container mx-auto max-w-6xl">
            <div class="text-center mb-16">
                <h2 class="text-5xl font-bold mb-4 gradient-text">Featured Projects</h2>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                ${projects.map((project: any) => {
        const image = project.featuredImage?.asset?.url ? (imageMap[project.featuredImage.asset.url] || project.featuredImage.asset.url) : null
        return `
                    <div class="glass rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300">
                        ${image ? `<div class="relative h-64"><img src="${image}" alt="${escapeHtml(project.title)}" class="w-full h-full object-cover"></div>` : ''}
                        <div class="p-6">
                            <div class="mb-2">
                                <span class="text-xs font-semibold px-2 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30">
                                    ${escapeHtml(project.category || 'Project')}
                                </span>
                            </div>
                            <h3 class="text-2xl font-bold text-white mb-3">${escapeHtml(project.title)}</h3>
                            <p class="mb-4 text-slate-300">${escapeHtml(project.shortDescription || project.description || '')}</p>
                            ${project.technologies?.length > 0 ? `
                            <div class="flex flex-wrap gap-2 mt-4">
                                ${project.technologies.slice(0, 4).map((tech: string) => `
                                <span class="text-xs px-2 py-1 rounded bg-teal-500/10 text-teal-300 border border-teal-500/20">${escapeHtml(tech)}</span>
                                `).join('')}
                            </div>
                            ` : ''}
                            <div class="flex gap-4 mt-6">
                                ${project.liveUrl ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" class="text-sm font-bold text-white hover:text-teal-400">View Live →</a>` : ''}
                                ${project.githubUrl ? `<a href="${escapeHtml(project.githubUrl)}" target="_blank" class="text-sm font-bold text-white hover:text-purple-400">GitHub →</a>` : ''}
                            </div>
                        </div>
                    </div>
                    `
    }).join('')}
            </div>
        </div>
    </section>
    `
}

function generateModernExperience(experience: any[], imageMap: ImageMap): string {
    if (experience.length === 0) return ''

    return `
    <section id="experience" class="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div class="container mx-auto max-w-5xl">
            <div class="text-center mb-16">
                <h2 class="text-5xl font-bold mb-4 gradient-text">Experience</h2>
            </div>
            <div class="space-y-6">
                ${experience.map((exp: any) => `
                <div class="glass rounded-2xl p-8 hover:bg-white/10 transition-colors">
                    <div class="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                        <div>
                            <h3 class="text-2xl font-bold text-white mb-2">${escapeHtml(exp.position)}</h3>
                            <div class="text-purple-400 font-medium text-lg">${escapeHtml(exp.company)}</div>
                        </div>
                        <div class="text-slate-400 text-sm bg-slate-800/50 px-3 py-1 rounded-full whitespace-nowrap">
                            ${escapeHtml(exp.startDate)} - ${exp.current ? 'Present' : escapeHtml(exp.endDate)}
                        </div>
                    </div>
                    ${exp.location ? `<div class="text-slate-500 text-sm mb-4">📍 ${escapeHtml(exp.location)}</div>` : ''}
                    ${exp.description ? `<p class="text-slate-300 leading-relaxed">${escapeHtml(exp.description)}</p>` : ''}
                    ${exp.technologies?.length > 0 ? `
                    <div class="flex flex-wrap gap-2 mt-4">
                        ${exp.technologies.map((tech: string) => `
                        <span class="text-xs px-2 py-1 rounded bg-slate-800 text-slate-300">${escapeHtml(tech)}</span>
                        `).join('')}
                    </div>
                    ` : ''}
                </div>
                `).join('')}
            </div>
        </div>
    </section>
    `
}

function generateModernEducation(education: any[], imageMap: ImageMap): string {
    if (education.length === 0) return ''

    return `
    <section id="education" class="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div class="container mx-auto max-w-5xl">
            <div class="text-center mb-16">
                <h2 class="text-5xl font-bold mb-4 gradient-text">Education</h2>
            </div>
            <div class="grid gap-6">
                ${education.map((edu: any) => `
                <div class="glass rounded-2xl p-8 border-l-4 border-l-teal-500">
                    <h3 class="text-2xl font-bold text-white mb-2">${escapeHtml(edu.degree)}</h3>
                    <div class="text-teal-400 font-medium mb-1">${escapeHtml(edu.institution)}</div>
                    ${edu.fieldOfStudy ? `<div class="text-slate-400 mb-2">${escapeHtml(edu.fieldOfStudy)}</div>` : ''}
                    <div class="text-slate-500 text-sm">
                        ${escapeHtml(edu.startDate)} - ${edu.current ? 'Present' : escapeHtml(edu.endDate)}
                    </div>
                    ${edu.description ? `<p class="mt-4 text-slate-300">${escapeHtml(edu.description)}</p>` : ''}
                </div>
                `).join('')}
            </div>
        </div>
    </section>
    `
}

function generateModernSkills(skills: any[]): string {
    if (skills.length === 0) return ''

    const grouped: Record<string, any[]> = {}
    skills.forEach(skill => {
        const cat = skill.category || 'Other'
        if (!grouped[cat]) grouped[cat] = []
        grouped[cat].push(skill)
    })

    return `
    <section id="skills" class="py-20 px-4 sm:px-6 lg:px-8 bg-slate-950">
        <div class="container mx-auto max-w-6xl">
            <div class="text-center mb-16">
                <h2 class="text-5xl font-bold mb-4 gradient-text">Skills & Expertise</h2>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${Object.entries(grouped).map(([category, categorySkills]) => `
                <div class="glass rounded-2xl p-6">
                    <h3 class="text-xl font-bold mb-6 capitalize text-purple-400 border-b border-purple-500/20 pb-2">${escapeHtml(category)}</h3>
                    <div class="grid grid-cols-2 gap-4">
                        ${categorySkills.map(skill => {
        const icon = getSkillIcon(skill.name)
        const svg = renderIconToSVG(icon, "w-6 h-6 mb-2 text-teal-400")
        return `
                            <div class="flex flex-col items-center justify-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors text-center">
                                ${svg}
                                <span class="text-sm text-slate-200">${escapeHtml(skill.name)}</span>
                            </div>
                            `
    }).join('')}
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
    </section>
    `
}

function generateModernBlog(posts: any[], imageMap: ImageMap): string {
    if (posts.length === 0) return ''

    return `
    <section id="blog" class="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div class="container mx-auto max-w-6xl">
            <div class="text-center mb-16">
                <h2 class="text-5xl font-bold mb-4 gradient-text">Latest Articles</h2>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${posts.map((post: any) => {
        const image = post.featuredImage?.asset?.url ? (imageMap[post.featuredImage.asset.url] || post.featuredImage.asset.url) : null
        return `
                    <article class="glass rounded-2xl overflow-hidden hover:scale-105 transition-transform duration-300">
                        ${image ? `<div class="relative h-48"><img src="${image}" alt="${escapeHtml(post.title)}" class="w-full h-full object-cover"></div>` : ''}
                        <div class="p-6">
                            <h3 class="text-xl font-bold text-white mb-3 line-clamp-2">${escapeHtml(post.title)}</h3>
                            ${post.excerpt ? `<p class="text-slate-400 text-sm mb-4 line-clamp-3">${escapeHtml(post.excerpt)}</p>` : ''}
                            <div class="flex items-center text-xs text-slate-500 mt-auto">
                                ${post.publishedAt ? `<span>${new Date(post.publishedAt).toLocaleDateString()}</span>` : ''}
                                ${post.readTime ? `<span class="mx-2">•</span><span>${post.readTime} min read</span>` : ''}
                            </div>
                        </div>
                    </article>
                    `
    }).join('')}
            </div>
        </div>
    </section>
    `
}
