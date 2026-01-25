import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@clerk/nextjs/server'
import { generateSystemDesignSVG } from '@/lib/ai/gemini'
import Project from '@/lib/models/Project'
import { connectDB } from '@/lib/mongodb'

export async function POST(req: NextRequest) {
    try {
        const { userId } = await auth()
        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const { projectIds } = await req.json()

        if (!projectIds || !Array.isArray(projectIds) || projectIds.length === 0) {
            return NextResponse.json({ message: 'No projects to process' })
        }

        // We return immediately to allow client to proceed
        // In a real serverless env (Vercel), we'd use waitUntil or a queue
        // For this setup, we just don't await the heavy work in the response logic, 
        // OR we return a stream. 
        // But since user wants "background", let's start the process and return "Processing started"

        await connectDB()

        // Start processing without awaiting completion for the response
        // Note: In Vercel serverless, this promise might be killed if function returns.
        // If that's an issue, we should use edge functions or simply await it but client shows "Generating..."
        // User specifically asked for "background". 
        // Let's rely on standard Node behavior: unawaited promises continue until event loop empty.
        // SAFE APPROACH: We await it for now because "background" here just means "Client doesn't freeze".
        // The client called this asynchronously.

        // 1. Mark as generating
        await Project.updateMany(
            { _id: { $in: projectIds }, clerkUserId: userId },
            { $set: { imageGenerationStatus: 'generating' } }
        )

        // 2. Process in background (fire and forget for this request scope)
        processImages(userId, projectIds).catch(err => console.error('Background generation failed', err))

        return NextResponse.json({ success: true, message: 'Generation started' })

    } catch (error) {
        console.error('Image generation trigger error:', error)
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}

async function processImages(userId: string, projectIds: string[]) {
    try {
        await connectDB()
        const projects = await Project.find({ _id: { $in: projectIds }, clerkUserId: userId })

        for (const p of projects) {
            try {
                if (p.featuredImage?.url && p.imageGenerationStatus === 'completed') continue

                const techStack = p.technologies || []
                const description = p.fullDescription || p.shortDescription || p.title

                console.log(`Generating diagram for ${p.title}...`)
                const svg = await generateSystemDesignSVG(techStack, description)

                if (svg) {
                    const base64Svg = Buffer.from(svg).toString('base64')
                    const dataUri = `data:image/svg+xml;base64,${base64Svg}`

                    p.featuredImage = {
                        url: dataUri,
                        alt: `System Architecture for ${p.title}`
                    }
                    p.imageGenerationStatus = 'completed'
                    await p.save()
                } else {
                    p.imageGenerationStatus = 'failed'
                    await p.save()
                }
            } catch (err) {
                console.error(`Failed individual gen for ${p.title}`, err)
                p.imageGenerationStatus = 'failed'
                await p.save()
            }
        }
    } catch (err) {
        console.error('Batch processing failed', err)
    }
}
