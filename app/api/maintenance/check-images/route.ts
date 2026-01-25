import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Project from '@/lib/models/Project'
import { model } from '@/lib/ai/gemini'

export const dynamic = 'force-dynamic'

export async function GET() {
    try {
        await connectDB()
        const projects = await Project.find({
            $or: [
                { 'featuredImage.url': { $exists: false } },
                { 'featuredImage.url': '' },
                { 'featuredImage.url': null }
            ]
        }).limit(1)

        const updates = []

        for (const project of projects) {
            try {
                const prompt = `
                    You are an expert SVG artist. Generate a minimalist, abstract, monochrome SVG (black on white background or transparent) illustration for a tech project titled "${project.title}".
                    Description: ${project.shortDescription}
                    
                    Rules:
                    1. Aspect ratio 16:9 (e.g., viewBox="0 0 1600 900").
                    2. Style: Minimalist, geometric, clean lines, high tech, "Neo-Grotesk" aesthetic.
                    3. Colors: Use only black (#222222) and varying opacities. Background should be transparent.
                    4. No text inside the SVG.
                    5. Return ONLY the raw SVG code starting with <svg and ending with </svg>. Do not wrap in markdown code blocks.
                `

                const result = await model.generateContent(prompt)
                const response = await result.response
                let svg = response.text().trim()

                // Clean up markdown if present
                svg = svg.replace(/```svg/g, '').replace(/```xml/g, '').replace(/```/g, '')

                // Encode to Data URI
                const base64Svg = Buffer.from(svg).toString('base64')
                const dataUri = `data:image/svg+xml;base64,${base64Svg}`

                project.featuredImage = {
                    url: dataUri,
                    alt: `${project.title} Illustration`
                }
                await project.save()

                updates.push({
                    title: project.title,
                    status: 'Generated'
                })
            } catch (err) {
                console.error(`Failed to generate image for ${project.title}:`, err)
                updates.push({
                    title: project.title,
                    status: 'Failed',
                    error: String(err)
                })
            }
        }

        return NextResponse.json({
            count: projects.length,
            updates
        })
    } catch (error) {
        return NextResponse.json({ error: String(error) }, { status: 500 })
    }
}
