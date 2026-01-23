interface ResumePreviewProps {
    data: {
        user?: {
            username?: string
            displayName?: string
            email?: string
        }
        profile: {
            fullName: string
            email?: string
            phoneNumber?: string
            location?: string
            bio?: string
            socialLinks?: Array<{
                platform: string
                url: string
            }>
        }
        experience?: Array<{
            company: string
            position: string
            location?: string
            startDate: string | null
            endDate?: string | null
            current?: boolean
            description?: string
        }>
        education?: Array<{
            institution: string
            degree: string
            field?: string
            startDate: string | null
            endDate?: string | null
            current?: boolean
        }>
        skills?: Array<{
            name: string
            category?: string
        }>
        projects?: Array<{
            title: string
            shortDescription?: string
            description?: string
            technologies?: string[]
            liveUrl?: string
        }>
    }
}

export function ResumePreview({ data }: ResumePreviewProps) {
    const { profile, experience, education, skills, projects } = data

    return (
        <div id="resume-preview" className="bg-white text-black p-8 max-w-[210mm] mx-auto min-h-[297mm] shadow-lg print:shadow-none print:max-w-none print:w-full print:h-auto print:mx-0 print:p-0">
            {/* Header */}
            <header className="border-b-2 border-gray-800 pb-4 mb-6">
                <h1 className="text-3xl font-bold uppercase tracking-wide text-center mb-2">{profile.fullName}</h1>

                <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                    {profile.email && <span>{profile.email}</span>}
                    {profile.phoneNumber && <span>• {profile.phoneNumber}</span>}
                    {profile.location && <span>• {profile.location}</span>}
                    {profile.socialLinks?.map((link, i) => (
                        <span key={i}>• <a href={link.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{link.platform}</a></span>
                    ))}
                    {data.user?.username && <span>• {`ai-landing.com/${data.user.username}`}</span>}
                </div>
            </header>

            {/* Summary */}
            {profile.bio && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-2 pb-1 text-gray-800">Professional Summary</h2>
                    <p className="text-sm leading-relaxed text-gray-700">{profile.bio}</p>
                </section>
            )}

            {/* Skills */}
            {skills && skills.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-2 pb-1 text-gray-800">Key Skills</h2>
                    <div className="text-sm text-gray-700 flex flex-wrap gap-x-2">
                        {skills.map((skill, i) => (
                            <span key={i} className="bg-gray-100 px-2 py-0.5 rounded print:bg-transparent print:p-0">
                                {skill.name}{i < skills.length - 1 ? ',' : ''}
                            </span>
                        ))}
                    </div>
                </section>
            )}

            {/* Experience */}
            {experience && experience.length > 0 && (
                <section className="mb-6">
                    <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-3 pb-1 text-gray-800">Professional Experience</h2>
                    <div className="space-y-4">
                        {experience.map((exp, i) => (
                            <div key={i} className="page-break-inside-avoid">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-gray-900">{exp.position}</h3>
                                    <span className="text-sm text-gray-600 whitespace-nowrap">
                                        {formatDate(exp.startDate)} – {exp.current ? 'Present' : formatDate(exp.endDate)}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center mb-2 text-sm">
                                    <span className="font-medium text-gray-800">{exp.company}</span>
                                    <span className="text-gray-500 italic">{exp.location}</span>
                                </div>
                                {exp.description && (
                                    <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                                        {exp.description}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Projects */}
            {projects && projects.length > 0 && (
                <section className="mb-6 page-break-inside-avoid">
                    <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-3 pb-1 text-gray-800">Key Projects</h2>
                    <div className="space-y-3">
                        {projects.map((project, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-bold text-gray-900 text-sm">{project.title}</h3>
                                    {project.liveUrl && (
                                        <a href={project.liveUrl} className="text-xs text-blue-600 underline print:no-underline print:text-gray-600">
                                            Live Demo
                                        </a>
                                    )}
                                </div>
                                <p className="text-sm text-gray-700">{project.shortDescription || project.description?.substring(0, 150)}</p>
                                {project.technologies && (
                                    <div className="text-xs text-gray-500 mt-1">
                                        Stack: {project.technologies.join(', ')}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </section>
            )}

            {/* Education */}
            {education && education.length > 0 && (
                <section className="mb-6 page-break-inside-avoid">
                    <h2 className="text-sm font-bold uppercase border-b border-gray-300 mb-3 pb-1 text-gray-800">Education</h2>
                    <div className="space-y-3">
                        {education.map((edu, i) => (
                            <div key={i}>
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-gray-900">{edu.institution}</h3>
                                    <span className="text-sm text-gray-600">
                                        {formatDate(edu.startDate)} – {edu.current ? 'Present' : formatDate(edu.endDate)}
                                    </span>
                                </div>
                                <div className="text-sm text-gray-700">
                                    {edu.degree} in {edu.field}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            )}
        </div>
    )
}

function formatDate(dateStr: string | null | undefined) {
    if (!dateStr) return ''
    try {
        return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
    } catch (e) {
        return dateStr
    }
}
