import { defineType, defineField } from 'sanity'
import { getInitialClerkUserId } from '../lib/documentFiltering'

export default defineType({
    name: 'profile',
    title: 'Profile',
    type: 'document',
    fields: [
        defineField({
            name: 'clerkUserId',
            title: 'Clerk User ID',
            type: 'string',
            description: 'Links this profile to a specific user account',
            validation: (Rule) => Rule.required(),
            readOnly: true,
            hidden: true,
            initialValue: getInitialClerkUserId,
        }),
        defineField({
            name: 'user',
            title: 'User',
            type: 'reference',
            to: [{ type: 'portfolioUser' }],
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'tagline',
            title: 'Tagline',
            type: 'string',
            description: 'Professional tagline (e.g., "Full-Stack Developer & Designer")',
        }),
        defineField({
            name: 'bio',
            title: 'Bio',
            type: 'text',
            rows: 4,
            description: 'Short biography for about section',
        }),
        defineField({
            name: 'avatar',
            title: 'Profile Picture',
            type: 'image',
            options: {
                hotspot: true,
            },
        }),
        defineField({
            name: 'selectedTemplate',
            title: 'Portfolio Template',
            type: 'string',
            description: 'Choose your portfolio design template',
            options: {
                list: [
                    { title: 'Professional - Clean & Corporate', value: 'professional' },
                    { title: 'Modern - Contemporary & Sleek', value: 'modern' },
                    { title: 'Creative - Bold & Experimental', value: 'creative' }
                ],
                layout: 'radio'
            },
            initialValue: 'professional',
            validation: (Rule) => Rule.required()
        }),
        defineField({
            name: 'resumeUrl',
            title: 'Resume URL',
            type: 'url',
            description: 'Link to downloadable resume/CV',
        }),
        defineField({
            name: 'location',
            title: 'Location',
            type: 'string',
            description: 'City and country (e.g., "San Francisco, CA")',
        }),
        defineField({
            name: 'socialLinks',
            title: 'Social Media Links',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        {
                            name: 'platform',
                            type: 'string',
                            options: {
                                list: [
                                    { title: 'GitHub', value: 'github' },
                                    { title: 'LinkedIn', value: 'linkedin' },
                                    { title: 'Twitter/X', value: 'twitter' },
                                    { title: 'Instagram', value: 'instagram' },
                                    { title: 'Medium', value: 'medium' },
                                    { title: 'Dev.to', value: 'devto' },
                                ],
                            },
                        },
                        {
                            name: 'url',
                            type: 'url',
                        },
                    ],
                    preview: {
                        select: {
                            platform: 'platform',
                            url: 'url',
                        },
                        prepare({ platform, url }) {
                            return {
                                title: platform,
                                subtitle: url,
                            }
                        },
                    },
                },
            ],
        }),
    ],
    preview: {
        select: {
            title: 'user.displayName',
            subtitle: 'tagline',
            media: 'avatar',
        },
    },
})
