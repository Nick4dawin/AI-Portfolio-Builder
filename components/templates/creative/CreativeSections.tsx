/**
 * Creative Template - All Sections
 * Includes: About, Projects, Experience, Education, Skills, Blog
 * Bold cyberpunk aesthetic with neon gradients
 */

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { MapPin, Mail, Calendar, Briefcase, GraduationCap, ExternalLink, Github, Clock, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import type { AboutProps, ProjectsProps, ExperienceProps, EducationProps, SkillsProps, BlogProps } from '@/lib/templates/types'
import { getSkillIcon } from '@/lib/skill-icons'

// Helper to format dates
const formatDate = (dateStr?: string) => {
    if (!dateStr) return ''
    return new Date(dateStr).toLocaleDateString(undefined, { year: 'numeric', month: 'long' })
}

// About Section
export function CreativeAbout({ bio, location, email }: AboutProps) {
    return (
        <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-black via-purple-950 to-black relative overflow-hidden">
            {/* Neon Grid */}
            <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: 'linear-gradient(rgba(236, 72, 153, 0.3) 2px, transparent 2px), linear-gradient(90deg, rgba(6, 182, 212, 0.3) 2px, transparent 2px)',
                backgroundSize: '100px 100px'
            }} />

            <div className="container mx-auto max-w-4xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-6xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-500">
                        About Me
                    </h2>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative bg-gradient-to-br from-pink-900/20 to-cyan-900/20 rounded-3xl p-8 border-2 border-pink-500/50 shadow-2xl shadow-pink-500/20"
                >
                    <p className="text-xl text-slate-200 leading-relaxed whitespace-pre-wrap mb-6">
                        {bio}
                    </p>

                    {(location || email) && (
                        <div className="flex flex-wrap gap-6 justify-center pt-6 border-t-2 border-cyan-500/50">
                            {location && (
                                <div className="flex items-center gap-2 text-cyan-300 font-bold">
                                    <MapPin className="w-6 h-6" />
                                    <span>{location}</span>
                                </div>
                            )}
                            {email && (
                                <div className="flex items-center gap-2 text-pink-300 font-bold">
                                    <Mail className="w-6 h-6" />
                                    <a href={`mailto:${email}`} className="hover:text-cyan-300 transition-colors">
                                        {email}
                                    </a>
                                </div>
                            )}
                        </div>
                    )}
                </motion.div>
            </div>
        </section>
    )
}

// Projects Section
export function CreativeProjects({ projects, featured = false }: ProjectsProps) {
    const displayProjects = featured ? projects.filter(p => p.featured) : projects

    if (displayProjects.length === 0) return null

    return (
        <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-black relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-pink-600/10 via-purple-600/10 to-cyan-600/10" />

            <div className="container mx-auto max-w-7xl relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-6xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-500">
                        {featured ? 'Featured Work' : 'Projects'}
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {displayProjects.map((project, index) => (
                        <motion.div
                            key={project.slug}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10, scale: 1.02 }}
                            className="group relative bg-gradient-to-br from-pink-900/20 to-cyan-900/20 rounded-3xl overflow-hidden border-2 border-pink-500/50 hover:border-cyan-500 transition-all"
                        >
                            <div className="relative h-56 overflow-hidden border-b-2 border-pink-500/20">
                                {project.featuredImage ? (
                                    <>
                                        <Image
                                            src={project.featuredImage.url}
                                            alt={project.featuredImage.alt}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                                    </>
                                ) : (
                                    <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br ${[
                                        'from-pink-600 to-purple-600',
                                        'from-cyan-600 to-blue-600',
                                        'from-violet-600 to-fuchsia-600',
                                        'from-emerald-600 to-teal-600',
                                        'from-rose-600 to-orange-600'
                                    ][index % 5]}`}>
                                        {project.imageGenerationStatus === 'generating' || project.imageGenerationStatus === 'pending' ? (
                                            <div className="flex flex-col items-center gap-2">
                                                <div className="animate-spin h-6 w-6 border-2 border-cyan-400 border-t-transparent rounded-full shadow-[0_0_10px_rgba(6,182,212,0.8)]" />
                                                <span className="text-cyan-300 text-xs font-bold animate-pulse tracking-widest">DESIGNING_</span>
                                            </div>
                                        ) : (
                                            <span className="text-white/20 text-4xl font-black">{project.title.charAt(0)}</span>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="p-6">
                                {project.category && (
                                    <Badge className="mb-3 bg-gradient-to-r from-pink-600 to-cyan-600 text-white border-none font-bold">
                                        {project.category}
                                    </Badge>
                                )}

                                <h3 className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 mb-3">
                                    {project.title}
                                </h3>

                                <p className="text-slate-300 mb-4 line-clamp-3">
                                    {project.shortDescription}
                                </p>

                                {project.technologies && project.technologies.length > 0 && (
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        {project.technologies.slice(0, 4).map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded-full border border-cyan-500/50 font-semibold"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                )}

                                <div className="flex gap-3">
                                    {project.liveUrl && (
                                        <Button
                                            asChild
                                            size="sm"
                                            className="bg-gradient-to-r from-pink-600 to-cyan-600 hover:from-pink-500 hover:to-cyan-500 font-bold"
                                        >
                                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                                                <ExternalLink className="w-4 h-4 mr-2" />
                                                Live
                                            </a>
                                        </Button>
                                    )}
                                    {project.githubUrl && (
                                        <Button
                                            asChild
                                            size="sm"
                                            variant="outline"
                                            className="border-2 border-pink-500/50 hover:border-cyan-500 text-slate-200 font-bold"
                                        >
                                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                                <Github className="w-4 h-4 mr-2" />
                                                Code
                                            </a>
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

// Experience Section 
export function CreativeExperience({ experiences }: { experiences: ExperienceProps[] }) {
    if (experiences.length === 0) return null

    return (
        <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-black via-purple-950 to-black">
            <div className="container mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-6xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-500">
                        Experience
                    </h2>
                </motion.div>

                <div className="space-y-8">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative bg-gradient-to-br from-pink-900/20 to-cyan-900/20 rounded-3xl p-6 border-2 border-pink-500/50 hover:border-cyan-500 transition-all"
                        >
                            <div className="flex items-start gap-4">
                                {exp.companyLogo && (
                                    <div className="flex-shrink-0 w-20 h-20 relative rounded-2xl overflow-hidden border-2 border-cyan-500/50">
                                        <Image src={exp.companyLogo.url} alt={exp.companyLogo.alt} fill className="object-cover" />
                                    </div>
                                )}

                                <div className="flex-1">
                                    <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 mb-2">
                                        {exp.position}
                                    </h3>
                                    <div className="flex flex-wrap gap-4 text-sm mb-3">
                                        <div className="flex items-center gap-1 text-pink-300 font-bold">
                                            <Briefcase className="w-5 h-5" />
                                            <span>{exp.company}</span>
                                        </div>
                                        {exp.location && (
                                            <div className="flex items-center gap-1 text-cyan-300 font-semibold">
                                                <MapPin className="w-5 h-5" />
                                                <span>{exp.location}</span>
                                            </div>
                                        )}
                                        <div className="flex items-center gap-1 text-slate-400">
                                            <Calendar className="w-5 h-5" />
                                            <span>{formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}</span>
                                        </div>
                                    </div>

                                    {exp.description && (
                                        <p className="text-slate-300 mb-4 whitespace-pre-wrap">{exp.description}</p>
                                    )}

                                    {exp.technologies && exp.technologies.length > 0 && (
                                        <div className="flex flex-wrap gap-2">
                                            {exp.technologies.map((tech, idx) => (
                                                <span key={idx} className="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-sm rounded-full border border-cyan-500/50 font-semibold">
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

// Education, Skills, and Blog sections follow the same neon aesthetic pattern
export function CreativeEducation({ education }: { education: EducationProps[] }) {
    if (education.length === 0) return null

    return (
        <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
            <div className="container mx-auto max-w-5xl">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
                    <h2 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-500">Education</h2>
                </motion.div>

                <div className="grid gap-6">
                    {education.map((edu, index) => (
                        <motion.div key={index} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-gradient-to-br from-pink-900/20 to-cyan-900/20 rounded-3xl p-6 border-2 border-pink-500/50">
                            <div className="flex items-start gap-4">
                                {edu.logo && (
                                    <div className="w-20 h-20 relative rounded-2xl overflow-hidden border-2 border-cyan-500/50">
                                        <Image src={edu.logo.url} alt={edu.logo.alt} fill className="object-cover" />
                                    </div>
                                )}
                                <div>
                                    <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 mb-2">{edu.degree}</h3>
                                    <div className="flex flex-wrap gap-4 text-sm mb-3">
                                        <span className="text-pink-300 font-bold flex items-center gap-1"><GraduationCap className="w-5 h-5" />{edu.institution}</span>
                                        {edu.field && <span className="text-cyan-300">• {edu.field}</span>}
                                        <span className="text-slate-400 flex items-center gap-1"><Calendar className="w-5 h-5" />{formatDate(edu.startDate)} - {edu.current ? 'Present' : formatDate(edu.endDate)}</span>
                                    </div>
                                    {edu.description && <p className="text-slate-300 whitespace-pre-wrap">{edu.description}</p>}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export function CreativeSkills({ skills }: SkillsProps) {
    if (skills.length === 0) return null

    return (
        <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-black via-purple-950 to-black relative overflow-hidden">
            <div className="container mx-auto max-w-6xl">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
                    <h2 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-500">Skills & Expertise</h2>
                </motion.div>

                <div className="flex flex-wrap gap-4 justify-center max-w-5xl mx-auto">
                    {skills.map((skill, idx) => {
                        const SkillIcon: React.ComponentType<{ className?: string }> = getSkillIcon(skill.name) as any
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.03 }}
                                className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-br from-pink-500/20 to-cyan-500/20 text-cyan-300 font-bold rounded-lg border-2 border-pink-500/50 hover:border-cyan-500 transition-all group"
                            >
                                <SkillIcon className="w-5 h-5 text-pink-400 group-hover:text-cyan-400 transition-colors" />
                                <span>{skill.name}</span>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export function CreativeBlog({ posts }: BlogProps) {
    if (posts.length === 0) return null

    return (
        <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
            <div className="container mx-auto max-w-6xl">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-16">
                    <h2 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cyan-500">Blog</h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {posts.map((post, index) => (
                        <motion.article key={post.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} whileHover={{ y: -10 }} className="bg-gradient-to-br from-pink-900/20 to-cyan-900/20 rounded-3xl overflow-hidden border-2 border-pink-500/50 hover:border-cyan-500 transition-all">
                            {post.featuredImage && (
                                <div className="relative h-48">
                                    <Image src={post.featuredImage.url} alt={post.featuredImage.alt} fill className="object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
                                </div>
                            )}

                            <div className="p-6">
                                {post.category && <Badge className="mb-3 bg-gradient-to-r from-pink-600 to-cyan-600 text-white border-none font-bold">{post.category}</Badge>}
                                <h3 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 mb-3 line-clamp-2">{post.title}</h3>
                                {post.excerpt && <p className="text-slate-300 text-sm mb-4 line-clamp-3">{post.excerpt}</p>}

                                <div className="flex items-center gap-4 text-xs text-slate-500">
                                    {post.publishedAt && (
                                        <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /><span>{new Date(post.publishedAt).toLocaleDateString()}</span></div>
                                    )}
                                    {post.readTime && (
                                        <div className="flex items-center gap-1"><Clock className="w-3 h-3" /><span>{post.readTime} min</span></div>
                                    )}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    )
}
