/**
 * Export Utilities
 * 
 * Helper functions for exporting portfolios as static sites
 */

/**
 * Download an asset from a URL and return as base64 data URL
 */
export async function downloadAsset(url: string): Promise<string> {
    try {
        const response = await fetch(url)
        if (!response.ok) {
            console.error(`Failed to download asset: ${url}`)
            return url // Return original URL as fallback
        }

        const blob = await response.blob()
        const arrayBuffer = await blob.arrayBuffer()
        const buffer = Buffer.from(arrayBuffer)
        const base64 = buffer.toString('base64')
        const mimeType = blob.type || 'image/jpeg'

        return `data:${mimeType};base64,${base64}`
    } catch (error) {
        console.error(`Error downloading asset ${url}:`, error)
        return url // Return original URL as fallback
    }
}

/**
 * Download an asset and return as buffer for ZIP storage
 */
export async function downloadAssetAsBuffer(url: string): Promise<{ buffer: Buffer; filename: string; mimeType: string } | null> {
    try {
        const response = await fetch(url)
        if (!response.ok) {
            console.error(`Failed to download asset: ${url}`)
            return null
        }

        const blob = await response.blob()
        const arrayBuffer = await blob.arrayBuffer()
        const buffer = Buffer.from(arrayBuffer)

        // Extract filename from URL
        const urlObj = new URL(url)
        const pathname = urlObj.pathname
        const filename = pathname.split('/').pop() || 'image.jpg'

        const mimeType = blob.type || 'image/jpeg'

        return { buffer, filename, mimeType }
    } catch (error) {
        console.error(`Error downloading asset ${url}:`, error)
        return null
    }
}

/**
 * Extract all image URLs from portfolio data
 */
export function extractImageUrls(portfolioData: any): string[] {
    const urls: string[] = []

    // Profile avatar
    if (portfolioData.profile?.avatar?.asset?.url) {
        urls.push(portfolioData.profile.avatar.asset.url)
    }

    // Education logos
    portfolioData.education?.forEach((item: any) => {
        if (item.logo?.asset?.url) {
            urls.push(item.logo.asset.url)
        }
    })

    // Experience logos
    portfolioData.experience?.forEach((item: any) => {
        if (item.companyLogo?.asset?.url) {
            urls.push(item.companyLogo.asset.url)
        }
    })

    // Project images
    portfolioData.projects?.forEach((item: any) => {
        if (item.featuredImage?.asset?.url) {
            urls.push(item.featuredImage.asset.url)
        }
    })

    // Blog post images
    portfolioData.posts?.forEach((item: any) => {
        if (item.featuredImage?.asset?.url) {
            urls.push(item.featuredImage.asset.url)
        }
    })

    return [...new Set(urls)] // Remove duplicates
}

/**
 * Generate Netlify configuration
 */
export function generateNetlifyConfig(): string {
    return `# Netlify Configuration
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
`
}

/**
 * Generate Vercel configuration
 */
export function generateVercelConfig(): string {
    return JSON.stringify({
        "version": 2,
        "routes": [
            {
                "src": "/(.*)",
                "dest": "/index.html"
            }
        ]
    }, null, 2)
}

/**
 * Generate README for the exported portfolio
 */
export function generateReadme(username: string): string {
    return `# Portfolio - ${username}

This is a static export of your portfolio website.

## Deployment

### Option 1: Netlify Drop
1. Visit https://app.netlify.com/drop
2. Drag and drop this entire folder
3. Your site will be live instantly!

### Option 2: Vercel
1. Install Vercel CLI: \`npm i -g vercel\`
2. Run \`vercel\` in this directory
3. Follow the prompts

### Option 3: GitHub Pages
1. Create a new GitHub repository
2. Push this folder to the repository
3. Enable GitHub Pages in repository settings

## Local Preview

Simply open \`index.html\` in your web browser.

## Files

- \`index.html\` - Your complete portfolio website
- \`assets/\` - All images and media files
- \`netlify.toml\` - Configuration for Netlify
- \`vercel.json\` - Configuration for Vercel

---

Generated on ${new Date().toISOString()}
`
}

/**
 * Escape HTML special characters
 */
export function escapeHtml(text: string | null | undefined): string {
    if (!text) return ''
    const map: Record<string, string> = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    }
    return text.replace(/[&<>"']/g, m => map[m])
}

/**
 * Format date for display
 */
export function formatDate(dateString: string | undefined): string {
    if (!dateString) return 'Present'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
}
