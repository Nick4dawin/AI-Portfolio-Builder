import { NextRequest, NextResponse } from 'next/server'
import { getUserPortfolio } from '@/lib/portfolio-data'
import { extractImageUrls, downloadAssetAsBuffer, generateNetlifyConfig, generateVercelConfig, generateReadme } from '@/lib/export-utils'
import { generateStaticHTML } from '@/lib/generate-html'
import JSZip from 'jszip'

export const dynamic = 'force-dynamic'

/**
 * Export Portfolio API
 * 
 * Generates a static HTML export of a user's portfolio
 * Returns a ZIP file ready for deployment
 */
export async function POST(request: NextRequest) {
    try {
        const body = await request.json()
        const { username } = body

        if (!username) {
            return NextResponse.json(
                { error: 'Username is required' },
                { status: 400 }
            )
        }

        // Fetch portfolio data from Sanity
        console.log(`[Export] Fetching portfolio data for: ${username}`)
        const portfolioData = await getUserPortfolio(username)

        if (!portfolioData || !portfolioData.profile) {
            return NextResponse.json(
                { error: 'Portfolio not found' },
                { status: 404 }
            )
        }

        // Extract all image URLs
        console.log('[Export] Extracting image URLs...')
        const imageUrls = extractImageUrls(portfolioData)
        console.log(`[Export] Found ${imageUrls.length} images to download`)

        // Download all assets and create image map
        const imageMap: { [url: string]: string } = {}
        const zip = new JSZip()
        const assetsFolder = zip.folder('assets')

        if (!assetsFolder) {
            throw new Error('Failed to create assets folder in ZIP')
        }

        // Download images
        let imageIndex = 0
        for (const url of imageUrls) {
            try {
                console.log(`[Export] Downloading image ${imageIndex + 1}/${imageUrls.length}: ${url}`)
                const asset = await downloadAssetAsBuffer(url)

                if (asset) {
                    // Determine file extension from mime type
                    const ext = asset.mimeType.split('/')[1] || 'jpg'
                    const filename = `image-${imageIndex}.${ext}`

                    // Add to ZIP
                    assetsFolder.file(filename, asset.buffer)

                    // Map original URL to local path
                    imageMap[url] = `assets/${filename}`
                    imageIndex++
                } else {
                    console.warn(`[Export] Failed to download: ${url}`)
                    // Keep original URL as fallback
                    imageMap[url] = url
                }
            } catch (error) {
                console.error(`[Export] Error downloading ${url}:`, error)
                imageMap[url] = url // Fallback to original URL
            }
        }

        console.log('[Export] Generating static HTML...')

        // Get selected template (default to professional if not set)
        const selectedTemplate = portfolioData.profile.selectedTemplate || 'professional'
        console.log(`[Export] Using template: ${selectedTemplate}`)

        // Generate static HTML with selected template
        const html = generateStaticHTML(username, portfolioData, imageMap, selectedTemplate)

        // Add files to ZIP
        zip.file('index.html', html)
        zip.file('netlify.toml', generateNetlifyConfig())
        zip.file('vercel.json', generateVercelConfig())
        zip.file('README.md', generateReadme(username))

        console.log('[Export] Creating ZIP archive...')
        // Generate ZIP file
        const zipBuffer = await zip.generateAsync({
            type: 'nodebuffer',
            compression: 'DEFLATE',
            compressionOptions: {
                level: 9
            }
        })

        console.log(`[Export] Export complete! ZIP size: ${(zipBuffer.length / 1024 / 1024).toFixed(2)} MB`)

        // Convert Buffer to Uint8Array for NextResponse
        const uint8Array = new Uint8Array(zipBuffer)

        // Return ZIP file
        return new NextResponse(uint8Array, {
            headers: {
                'Content-Type': 'application/zip',
                'Content-Disposition': `attachment; filename="${username}-portfolio.zip"`,
                'Content-Length': zipBuffer.length.toString(),
            },
        })

    } catch (error) {
        console.error('[Export] Error:', error)
        return NextResponse.json(
            { error: 'Failed to generate export', details: error instanceof Error ? error.message : 'Unknown error' },
            { status: 500 }
        )
    }
}
