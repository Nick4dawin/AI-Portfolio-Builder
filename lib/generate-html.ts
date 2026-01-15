/**
 * Static HTML Generation (Matching actual components)
 * 
 * Generates a complete static HTML file from portfolio data that matches the live React site
 */

import { escapeHtml, formatDate } from './export-utils'
import { generateModernHTML } from './generate-html-modern'
import { generateCreativeHTML } from './generate-html-creative'

interface ImageMap {
    [url: string]: string
}

/**
 * Extract CSS custom properties from globals.css to include in export
 */
function getCSSVariables(): string {
    return `
        /* CSS Custom Properties - Matching globals.css */
        :root {
            --background: 0 0% 100%;
            --foreground: 222.2 84% 4.9%;
            --card: 0 0% 100%;
            --card-foreground: 222.2 84% 4.9%;
            --popover: 0 0% 100%;
            --popover-foreground: 222.2 84% 4.9%;
            --primary: 262.1 83.3% 57.8%;
            --primary-foreground: 210 40% 98%;
            --secondary: 210 40% 96.1%;
            --secondary-foreground: 222.2 47.4% 11.2%;
            --muted: 210 40% 96.1%;
            --muted-foreground: 215.4 16.3% 46.9%;
            --accent: 210 40% 96.1%;
            --accent-foreground: 222.2 47.4% 11.2%;
            --destructive: 0 84.2% 60.2%;
            --destructive-foreground: 210 40% 98%;
            --border: 214.3 31.8% 91.4%;
            --input: 214.3 31.8% 91.4%;
            --ring: 262.1 83.3% 57.8%;
            --radius: 0.5rem;
        }
    `
}

/**
 * Generate complete static HTML for portfolio
 */
export function generateStaticHTML(
    username: string,
    portfolioData: any,
    imageMap: ImageMap,
    selectedTemplate: string = 'professional'
): string {
    const profile = portfolioData.profile
    const featuredProjects = portfolioData.projects?.filter((p: any) => p.featured).slice(0, 3) || []
    const allProjects = portfolioData.projects || []
    const latestPosts = portfolioData.posts?.slice(0, 3) || []
    const education = portfolioData.education || []
    const experience = portfolioData.experience || []
    const skills = portfolioData.skills || []

    const displayName = profile?.user?.displayName || username
    const tagline = profile?.tagline || 'Welcome to my portfolio'
    const bio = profile?.bio || ''

    // Choose HTML generation based on template
    switch (selectedTemplate) {
        case 'modern':
            return generateModernHTML(username, portfolioData, imageMap)
        case 'creative':
            return generateCreativeHTML(username, portfolioData, imageMap)
        case 'professional':
        default:
            return generateProfessionalHTML(username, portfolioData, imageMap)
    }
}

/**
 * Generate Professional Template HTML
 */
function generateProfessionalHTML(username: string, portfolioData: any, imageMap: ImageMap): string {
    const profile = portfolioData.profile
    const featuredProjects = portfolioData.projects?.filter((p: any) => p.featured).slice(0, 3) || []
    const allProjects = portfolioData.projects || []
    const latestPosts = portfolioData.posts?.slice(0, 3) || []
    const education = portfolioData.education || []
    const experience = portfolioData.experience || []
    const skills = portfolioData.skills || []

    const displayName = profile?.user?.displayName || username
    const tagline = profile?.tagline || 'Welcome to my portfolio'
    const bio = profile?.bio || ''

    // Generate the HTML with proper escaping
    const html = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(displayName)} - Portfolio</title>
    <meta name="description" content="${escapeHtml(tagline)}">
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            theme: {
                container: {
                    center: true,
                    padding: '2rem',
                    screens: {
                        '2xl': '1400px',
                    },
                },
                extend: {
                    colors: {
                        border: 'hsl(214.3 31.8% 91.4%)',
                        input: 'hsl(214.3 31.8% 91.4%)',
                        ring: 'hsl(262.1 83.3% 57.8%)',
                        background: 'hsl(0 0% 100%)',
                        foreground: 'hsl(222.2 84% 4.9%)',
                        primary: {
                            DEFAULT: 'hsl(262.1 83.3% 57.8%)',
                            foreground: 'hsl(210 40% 98%)',
                        },
                        secondary: {
                            DEFAULT: 'hsl(210 40% 96.1%)',
                            foreground: 'hsl(222.2 47.4% 11.2%)',
                        },
                        destructive: {
                            DEFAULT: 'hsl(0 84.2% 60.2%)',
                            foreground: 'hsl(210 40% 98%)',
                        },
                        muted: {
                            DEFAULT: 'hsl(210 40% 96.1%)',
                            foreground: 'hsl(215.4 16.3% 46.9%)',
                        },
                        accent: {
                            DEFAULT: 'hsl(210 40% 96.1%)',
                            foreground: 'hsl(222.2 47.4% 11.2%)',
                        },
                        popover: {
                            DEFAULT: 'hsl(0 0% 100%)',
                            foreground: 'hsl(222.2 84% 4.9%)',
                        },
                        card: {
                            DEFAULT: 'hsl(0 0% 100%)',
                            foreground: 'hsl(222.2 84% 4.9%)',
                        },
                    },
                    borderRadius: {
                        lg: '0.5rem',
                        md: 'calc(0.5rem - 2px)',
                        sm: 'calc(0.5rem - 4px)',
                    },
                }
            }
        }
    </script>
    <style>
        ${getCSSVariables()}

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', sans-serif;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
        }

        .scroll-mt-16 {
            scroll-margin-top: 4rem;
        }

        /* Hover lift effect */
        .hover-lift {
            transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .hover-lift:hover {
            transform: translateY(-8px);
            box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        /* Animations */
        @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(12px); }
        }

        .animate-bound {
            animation: bounce 1.5s infinite;
        }
    </style>
</head>
<body class="min-h-screen bg-background text-foreground">
    <!-- Navigation -->
    <nav class="sticky top-0 z-50 bg-background/80 backdrop-blur-lg border-b">
        <div class="container mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <a href="#" class="text-xl font-bold">${escapeHtml(displayName)}'s Portfolio</a>
                <div class="hidden md:flex items-center gap-8">
                    <a href="#" class="text-sm font-medium transition-colors hover:text-primary text-muted-foreground">Home</a>
                    <a href="#about" class="text-sm font-medium transition-colors hover:text-primary text-muted-foreground">About</a>
                    <a href="#education" class="text-sm font-medium transition-colors hover:text-primary text-muted-foreground">Education</a>
                    <a href="#experience" class="text-sm font-medium transition-colors hover:text-primary text-muted-foreground">Experience</a>
                    <a href="#projects" class="text-sm font-medium transition-colors hover:text-primary text-muted-foreground">Projects</a>
                    ${latestPosts.length > 0 ? '<a href="#blog" class="text-sm font-medium transition-colors hover:text-primary text-muted-foreground">Blog</a>' : ''}
                </div>
            </div>
        </div>
    </nav>

    <!-- Hero Section -->
    <section class="relative min-h-[90vh] flex items-center overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-purple-600/20 to-blue-600/20"></div>
        
        <div class="container relative z-10 px-4 sm:px-6 lg:px-8 py-20">
            <div class="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <div class="inline-block px-4 py-2 bg-primary/10 rounded-full mb-6">
                        <span class="text-sm font-medium text-primary">👋 Welcome to my portfolio</span>
                    </div>

                    <h1 class="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
                        ${escapeHtml(displayName)}
                    </h1>

                    <p class="text-2xl sm:text-3xl text-muted-foreground mb-6">
                        ${escapeHtml(tagline)}
                    </p>

                    ${bio ? `<p class="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">${escapeHtml(bio)}</p>` : ''}

                    ${profile?.socialLinks?.length > 0 ? `
                    <div class="flex gap-4 mt-8">
                        ${profile.socialLinks.map((link: any) => `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer" class="p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors text-sm font-medium">${escapeHtml(link.platform)}</a>`).join('')}
                    </div>
                    ` : ''}
                </div>

                <div class="relative">
                    <div class="relative w-full aspect-square max-w-md mx-auto">
                        <div class="absolute inset-0 bg-gradient-to-br from-violet-600 to-blue-600 rounded-full blur-3xl opacity-20"></div>
                        <div class="relative w-full h-full rounded-full overflow-hidden border-4 border-primary/20 backdrop-blur-sm bg-gradient-to-br from-purple-500/10 to-blue-500/10">
                            ${profile?.avatar?.asset?.url ? `<img src="${imageMap[profile.avatar.asset.url] || profile.avatar.asset.url}" alt="${escapeHtml(displayName)}" class="w-full h-full object-cover">` : `<div class="w-full h-full flex items-center justify-center text-9xl font-bold text-primary/20">${displayName.charAt(0)}</div>`}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30 scroll-mt-16">
        <div class="container mx-auto max-w-4xl">
            <div class="mb-16">
                <h1 class="text-5xl font-bold mb-4">About Me</h1>
                <p class="text-xl text-muted-foreground">${escapeHtml(tagline)}</p>
            </div>

            ${bio ? `
            <div class="mb-16">
                <h2 class="text-3xl font-bold mb-6">Bio</h2>
                <p class="text-lg leading-relaxed text-muted-foreground whitespace-pre-wrap">${escapeHtml(bio)}</p>
            </div>
            ` : ''}

            <!-- Contact Info -->
            <div class="mb-16 p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-blue-500/10 border-2 border-primary/20">
                <h2 class="text-3xl font-bold mb-6">Get in Touch</h2>
                <div class="space-y-4">
                    ${profile?.location ? `
                    <div class="flex items-center gap-3">
                        <span>📍</span>
                        <span>${escapeHtml(profile.location)}</span>
                    </div>
                    ` : ''}
                    ${profile?.user?.email ? `
                    <div class="flex items-center gap-3">
                        <span>✉️</span>
                        <a href="mailto:${escapeHtml(profile.user.email)}" class="hover:text-primary transition-colors">${escapeHtml(profile.user.email)}</a>
                    </div>
                    ` : ''}
                </div>
            </div>

            ${skills.length > 0 ? `
            <div>
                <h2 class="text-3xl font-bold mb-8">Skills & Expertise</h2>
                <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    ${skills.map((skill: any) => `
                    <div class="p-4 bg-card rounded-lg shadow border-2 border-border hover:border-primary/40 transition-all text-center">
                        <div class="font-semibold">${escapeHtml(skill.name)}</div>
                        ${skill.level ? `<div class="text-sm text-muted-foreground">${escapeHtml(skill.level)}</div>` : ''}
                    </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
        </div>
    </section>

    <!-- Education Section -->
    <section id="education" class="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
        <div class="container mx-auto max-w-4xl">
            <div class="mb-16">
                <h1 class="text-5xl font-bold mb-4">Education</h1>
                <p class="text-xl text-muted-foreground">My academic journey</p>
            </div>

            ${education.length === 0 ? `
            <div class="text-center py-20">
                <p class="text-muted-foreground text-lg">No education history added yet.</p>
            </div>
            ` : `
            <div class="space-y-12">
                ${education.map((item: any) => `
                <div class="flex gap-6 p-6 bg-card rounded-2xl shadow-lg border-2 border-border hover:border-primary/40 transition-all hover-lift">
                    ${item.logo?.asset?.url ? `
                    <img src="${imageMap[item.logo.asset.url] || item.logo.asset.url}" 
                         alt="${escapeHtml(item.institution)}"
                         class="w-16 h-16 object-contain rounded-lg">
                    ` : ''}
                    <div class="flex-1">
                        <h3 class="text-2xl font-bold mb-2">${escapeHtml(item.degree)}</h3>
                        <div class="text-lg text-muted-foreground mb-2">${escapeHtml(item.field)}</div>
                        <div class="text-primary font-semibold mb-2">${escapeHtml(item.institution)}</div>
                        <div class="text-sm text-muted-foreground mb-4">
                            ${formatDate(item.startDate)} - ${item.current ? 'Present' : formatDate(item.endDate)}
                        </div>
                        ${item.description ? `<p class="text-muted-foreground">${escapeHtml(item.description)}</p>` : ''}
                    </div>
                </div>
                `).join('')}
            </div>
            `}
        </div>
    </section>

    <!-- Experience Section -->
    <section id="experience" class="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30 scroll-mt-16">
        <div class="container mx-auto max-w-4xl">
            <div class="mb-16">
                <h1 class="text-5xl font-bold mb-4">Experience</h1>
                <p class="text-xl text-muted-foreground">My professional journey</p>
            </div>

            ${experience.length === 0 ? `
            <div class="text-center py-20">
                <p class="text-muted-foreground text-lg">No work experience added yet.</p>
            </div>
            ` : `
            <div class="space-y-12">
                ${experience.map((item: any) => `
                <div class="flex gap-6 p-6 bg-card rounded-2xl shadow-lg border-2 border-border hover:border-primary/40 transition-all hover-lift">
                    ${item.companyLogo?.asset?.url ? `
                    <img src="${imageMap[item.companyLogo.asset.url] || item.companyLogo.asset.url}" 
                         alt="${escapeHtml(item.company)}"
                         class="w-16 h-16 object-contain rounded-lg">
                    ` : ''}
                    <div class="flex-1">
                        <h3 class="text-2xl font-bold mb-2">${escapeHtml(item.position)}</h3>
                        <div class="text-lg text-muted-foreground mb-2">${escapeHtml(item.employmentType || '')}</div>
                        <div class="text-primary font-semibold mb-2">${escapeHtml(item.company)}</div>
                        ${item.location ? `<div class="text-sm text-muted-foreground mb-2">${escapeHtml(item.location)}</div>` : ''}
                        <div class="text-sm text-muted-foreground mb-4">
                            ${formatDate(item.startDate)} - ${item.current ? 'Present' : formatDate(item.endDate)}
                        </div>
                        ${item.description ? `<p class="text-muted-foreground mb-4">${escapeHtml(item.description)}</p>` : ''}
                        ${item.technologies?.length > 0 ? `
                        <div class="flex flex-wrap gap-2">
                            ${item.technologies.map((tech: string) => `
                            <span class="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">${escapeHtml(tech)}</span>
                            `).join('')}
                        </div>
                        ` : ''}
                    </div>
                </div>
                `).join('')}
            </div>
            `}
        </div>
    </section>

    <!-- Projects Section -->
    <section id="projects" class="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
        <div class="container mx-auto">
            <div class="mb-16">
                <h1 class="text-5xl font-bold mb-4">Projects</h1>
                <p class="text-xl text-muted-foreground">Things I've built</p>
            </div>

            ${allProjects.length === 0 ? `
            <div class="text-center py-20">
                <p class="text-muted-foreground text-lg">No projects yet.</p>
            </div>
            ` : `
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${allProjects.map((project: any) => `
                <div class="bg-card h-full flex flex-col overflow-hidden rounded-xl border-2 border-border hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover-lift group">
                    ${project.featuredImage?.asset?.url ? `
                    <div class="relative h-48 overflow-hidden bg-muted">
                        <img src="${imageMap[project.featuredImage.asset.url] || project.featuredImage.asset.url}" 
                             alt="${escapeHtml(project.title)}"
                             class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                        <div class="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                    ` : ''}
                    
                    <div class="p-6 flex-1 flex flex-col">
                        <span class="inline-flex items-center px-2 py-1 rounded-md border border-border w-fit mb-2 text-xs">${escapeHtml(project.category)}</span>
                        <h3 class="text-2xl font-bold group-hover:text-primary transition-colors mb-3">${escapeHtml(project.title)}</h3>
                        <p class="text-muted-foreground leading-relaxed mb-4 flex-1">${escapeHtml(project.shortDescription || '')}</p>
                        
                        ${project.technologies?.length > 0 ? `
                        <div class="flex flex-wrap gap-2 mb-4">
                            ${project.technologies.slice(0, 4).map((tech: string) => `
                            <span class="px-2 py-1 text-xs font-medium bg-primary/10 text-primary rounded">${escapeHtml(tech)}</span>
                            `).join('')}
                            ${project.technologies.length > 4 ? `<span class="px-2 py-1 text-xs font-medium text-muted-foreground">+${project.technologies.length - 4} more</span>` : ''}
                        </div>
                        ` : ''}

                        <div class="flex gap-2">
                            ${project.liveUrl ? `
                            <a href="${escapeHtml(project.liveUrl)}" target="_blank" class="flex-1 text-center px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm hover:opacity-90 transition-opacity">Live Demo</a>
                            ` : ''}
                            ${project.githubUrl ? `
                            <a href="${escapeHtml(project.githubUrl)}" target="_blank" class="flex-1 text-center px-4 py-2 border border-border rounded-md text-sm hover:bg-accent transition-colors">Code</a>
                            ` : ''}
                        </div>
                    </div>
                </div>
                `).join('')}
            </div>
            `}
        </div>
    </section>

    ${latestPosts.length > 0 ? `
    <!-- Blog Section -->
    <section id="blog" class="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30 scroll-mt-16">
        <div class="container mx-auto">
            <div class="mb-16">
                <h1 class="text-5xl font-bold mb-4">Latest Posts</h1>
                <p class="text-xl text-muted-foreground">Thoughts and insights</p>
            </div>
            <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                ${latestPosts.map((post: any) => `
                <div class="bg-card overflow-hidden rounded-xl border-2 border-border hover:border-primary/40 transition-all hover-lift group">
                    ${post.featuredImage?.asset?.url ? `
                    <div class="relative h-48 overflow-hidden bg-muted">
                        <img src="${imageMap[post.featuredImage.asset.url] || post.featuredImage.asset.url}" 
                             alt="${escapeHtml(post.title)}"
                             class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                    </div>
                    ` : ''}
                    <div class="p-6">
                        <h3 class="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">${escapeHtml(post.title)}</h3>
                        <p class="text-muted-foreground mb-4">${escapeHtml(post.excerpt || '')}</p>
                        ${post.publishedAt ? `<div class="text-sm text-muted-foreground">${formatDate(post.publishedAt)}</div>` : ''}
                    </div>
                </div>
                `).join('')}
            </div>
        </div>
    </section>
    ` : ''}
    
    <footer class="py-12 px-4 sm:px-6 lg:px-8 bg-muted/30 border-t">
        <div class="container mx-auto text-center">
            <p class="text-muted-foreground">&copy; ${new Date().getFullYear()} ${escapeHtml(displayName)}. All rights reserved.</p>
            <p class="text-sm text-muted-foreground mt-2">Built with Portfolio Builder</p>
        </div>
    </footer>
</body>
</html>`

    return html
}
