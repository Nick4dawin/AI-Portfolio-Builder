/**
 * Creative Template Static HTML Generator
 * 
 * Generates static HTML that matches the Creative React template design
 * Cyberpunk neon aesthetic with pink/cyan gradients and bold design
 */

import { escapeHtml } from './export-utils'

interface ImageMap {
    [url: string]: string
}

export function generateCreativeHTML(username: string, portfolioData: any, imageMap: ImageMap): string {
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
        @keyframes pulse-glow {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
        }
        .neon-border {
            border: 2px solid;
            border-image: linear-gradient(45deg, rgb(236, 72, 153), rgb(6, 182, 212)) 1;
        }
        .gradient-text {
            background: linear-gradient(to right, rgb(244, 114, 182), rgb(139, 92, 246), rgb(6, 182, 212));
            -webkit-background-clip: text;
            background-clip: text;
            -webkit-text-fill-color: transparent;
        }
    </style>
</head>
<body class="bg-black text-white">
    <section class="min-h-screen relative overflow-hidden flex items-center">
        <div class="absolute inset-0 bg-gradient-to-br from-pink-600 via-purple-600 to-cyan-600 opacity-50"></div>
        <div class="absolute inset-0" style="background: radial-gradient(circle at 50% 50%, rgba(255,0,255,0.3), transparent 50%);"></div>
        
        <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <div class="relative mb-6">
                        <h1 class="text-6xl sm:text-8xl font-black mb-4 gradient-text">${escapeHtml(displayName)}</h1>
                        <div class="absolute -inset-2 bg-gradient-to-r from-pink-600 to-cyan-600 opacity-30 blur-2xl"></div>
                    </div>
                    
                    <p class="text-3xl font-bold gradient-text mb-6">${escapeHtml(tagline)}</p>
                    ${bio ? `<p class="text-xl text-slate-300 leading-relaxed mb-8">${escapeHtml(bio)}</p>` : ''}
                    
                    ${socialLinks.length > 0 ? `
                    <div class="flex gap-4 mb-8">
                        ${socialLinks.map((link: any) => `
                        <a href="${escapeHtml(link.url)}" target="_blank" class="w-14 h-14 rounded-lg bg-gradient-to-br from-pink-500 to-cyan-500 p-[2px]">
                            <div class="w-full h-full bg-black rounded-lg flex items-center justify-center">
                                <span class="text-cyan-400">${link.platform}</span>
                            </div>
                        </a>
                        `).join('')}
                    </div>
                    ` : ''}
                </div>
                
                <div class="flex justify-center">
                    ${avatar
            ? `<div class="relative w-72 h-72 rounded-2xl overflow-hidden border-4 border-pink-500" style="box-shadow: 0 0 40px rgb(236, 72, 153);">
                            <img src="${avatar}" alt="${escapeHtml(displayName)}" class="w-full h-full object-cover">
                           </div>`
            : `<div class="w-72 h-72 rounded-2xl bg-gradient-to-br from-pink-600 via-purple-600 to-cyan-600 flex items-center justify-center text-9xl font-black border-4 border-pink-500" style="box-shadow: 0 0 40px rgb(236, 72, 153);">
                            ${escapeHtml(displayName.charAt(0))}
                           </div>`
        }
                </div>
            </div>
        </div>
    </section>

    ${generateCreativeProjects(projects, imageMap)}
    ${generateCreativeExperience(experience, imageMap)}
    ${generateCreativeEducation(education, imageMap)}
    ${generateCreativeSkills(skills)}
    ${generateCreativeBlog(posts, imageMap)}

    <footer class="py-12 px-4 sm:px-6 lg:px-8 bg-black border-t-2 border-pink-500">
        <div class="container mx-auto text-center">
            <p class="gradient-text font-bold">© ${new Date().getFullYear()} ${escapeHtml(displayName)}. All rights reserved.</p>
            <p class="text-sm mt-2 text-slate-500">Built with Portfolio Builder</p>
        </div>
    </footer>
</body>
</html>`.trim()
}

function generateCreativeProjects(projects: any[], imageMap: ImageMap): string {
    if (projects.length === 0) return ''

    return `
    <section id="projects" class="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div class="container mx-auto max-w-6xl">
            <h2 class="text-5xl font-black mb-16 text-center gradient-text">Featured Projects</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                ${projects.map((project: any) => {
        const image = project.featuredImage?.asset?.url ? (imageMap[project.featuredImage.asset.url] || project.featuredImage.asset.url) : null
        return `
                    <div class="bg-gradient-to-br from-pink-500/20 to-cyan-500/20 rounded-2xl overflow-hidden border-2 border-pink-500/50" style="box-shadow: 0 0 20px rgba(236, 72, 153, 0.3);">
                        ${image ? `<img src="${image}" alt="${escapeHtml(project.title)}" class="w-full h-64 object-cover">` : ''}
                        <div class="p-6">
                            <h3 class="text-2xl font-bold text-white mb-3">${escapeHtml(project.title)}</h3>
                            <p class="text-slate-300 mb-4">${escapeHtml(project.shortDescription || project.description || '')}</p>
                        </div>
                    </div>
                    `
    }).join('')}
            </div>
        </div>
    </section>
    `
}

function generateCreativeExperience(experience: any[], imageMap: ImageMap): string {
    if (experience.length === 0) return ''

    return `
    <section id="experience" class="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-purple-950/20">
        <div class="container mx-auto max-w-5xl">
            <h2 class="text-5xl font-black mb-16 text-center gradient-text">Experience</h2>
            <div class="space-y-6">
                ${experience.map((exp: any) => `
                <div class="bg-gradient-to-br from-pink-500/10 to-cyan-500/10 rounded-2xl p-6 border-2 border-pink-500/30">
                    <h3 class="text-2xl font-bold text-white mb-2">${escapeHtml(exp.position)}</h3>
                    <div class="flex flex-wrap gap-4 text-sm text-cyan-400 mb-3">
                        <span>💼 ${escapeHtml(exp.company)}</span>
                        ${exp.location ? `<span>📍 ${escapeHtml(exp.location)}</span>` : ''}
                        <span>📅 ${escapeHtml(exp.startDate)} - ${exp.current ? 'Present' : escapeHtml(exp.endDate)}</span>
                    </div>
                    ${exp.description ? `<p class="text-slate-300">${escapeHtml(exp.description)}</p>` : ''}
                </div>
                `).join('')}
            </div>
        </div>
    </section>
    `
}

function generateCreativeEducation(education: any[], imageMap: ImageMap): string {
    if (education.length === 0) return ''

    return `
    <section id="education" class="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div class="container mx-auto max-w-5xl">
            <h2 class="text-5xl font-black mb-16 text-center gradient-text">Education</h2>
            <div class="grid gap-6">
                ${education.map((edu: any) => `
                <div class="bg-gradient-to-br from-cyan-500/10 to-pink-500/10 rounded-2xl p-6 border-2 border-cyan-500/30">
                    <h3 class="text-2xl font-bold text-white mb-2">${escapeHtml(edu.degree)}</h3>
                    <div class="flex flex-wrap gap-4 text-sm text-pink-400 mb-3">
                        <span>🎓 ${escapeHtml(edu.school)}</span>
                        ${edu.fieldOfStudy ? `<span>• ${escapeHtml(edu.fieldOfStudy)}</span>` : ''}
                        <span>📅 ${escapeHtml(edu.startDate)} - ${edu.current ? 'Present' : escapeHtml(edu.endDate)}</span>
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
    </section>
    `
}

function generateCreativeSkills(skills: any[]): string {
    if (skills.length === 0) return ''

    const grouped: Record<string, any[]> = {}
    skills.forEach(skill => {
        const cat = skill.category || 'Other'
        if (!grouped[cat]) grouped[cat] = []
        grouped[cat].push(skill)
    })

    return `
    <section id="skills" class="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-black to-pink-950/20">
        <div class="container mx-auto max-w-6xl">
            <h2 class="text-5xl font-black mb-16 text-center gradient-text">Skills & Expertise</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${Object.entries(grouped).map(([category, categorySkills]) => `
                <div class="bg-gradient-to-br from-pink-500/10 to-cyan-500/10 rounded-2xl p-6 border-2 border-pink-500/30">
                    <h3 class="text-xl font-bold mb-4 capitalize gradient-text">${escapeHtml(category)}</h3>
                    <div class="flex flex-wrap gap-2">
                        ${categorySkills.map(skill => `
                        <span class="px-3 py-1.5 text-sm rounded-lg bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                            ${escapeHtml(skill.name)}
                        </span>
                        `).join('')}
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
    </section>
    `
}

function generateCreativeBlog(posts: any[], imageMap: ImageMap): string {
    if (posts.length === 0) return ''

    return `
    <section id="blog" class="py-20 px-4 sm:px-6 lg:px-8 bg-black">
        <div class="container mx-auto max-w-6xl">
            <h2 class="text-5xl font-black mb-16 text-center gradient-text">Latest Articles</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                ${posts.map((post: any) => {
        const image = post.featuredImage?.asset?.url ? (imageMap[post.featuredImage.asset.url] || post.featuredImage.asset.url) : null
        return `
                    <article class="bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-2xl overflow-hidden border-2 border-purple-500/30">
                        ${image ? `<img src="${image}" alt="${escapeHtml(post.title)}" class="w-full h-48 object-cover">` : ''}
                        <div class="p-6">
                            <h3 class="text-xl font-bold text-white mb-3">${escapeHtml(post.title)}</h3>
                            ${post.excerpt ? `<p class="text-sm text-slate-400">${escapeHtml(post.excerpt)}</p>` : ''}
                        </div>
                    </article>
                    `
    }).join('')}
            </div>
        </div>
    </section>
    `
}
