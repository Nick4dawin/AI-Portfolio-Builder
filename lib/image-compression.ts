/**
 * Image Compression Utility
 * 
 * Automatically compresses images larger than 5MB
 * Uses HTML5 Canvas for client-side compression
 */

export async function compressImage(file: File): Promise<File> {
    const MAX_SIZE_MB = 5
    const MAX_WIDTH = 1920
    const MAX_HEIGHT = 1920
    const COMPRESSION_QUALITY = 0.8

    // If file is smaller than limit, return origianl
    if (file.size <= MAX_SIZE_MB * 1024 * 1024) {
        return file
    }

    return new Promise((resolve, reject) => {
        const img = new Image()
        img.src = URL.createObjectURL(file)

        img.onload = () => {
            URL.revokeObjectURL(img.src)
            const canvas = document.createElement('canvas')
            let width = img.width
            let height = img.height

            // Calculate new dimensions while maintaining aspect ratio
            if (width > height) {
                if (width > MAX_WIDTH) {
                    height = Math.round((height * MAX_WIDTH) / width)
                    width = MAX_WIDTH
                }
            } else {
                if (height > MAX_HEIGHT) {
                    width = Math.round((width * MAX_HEIGHT) / height)
                    height = MAX_HEIGHT
                }
            }

            canvas.width = width
            canvas.height = height

            const ctx = canvas.getContext('2d')
            if (!ctx) {
                reject(new Error('Failed to get canvas context'))
                return
            }

            ctx.drawImage(img, 0, 0, width, height)

            // Convert to blob
            canvas.toBlob(
                (blob) => {
                    if (!blob) {
                        reject(new Error('Compression failed'))
                        return
                    }

                    // Create new file from blob
                    const compressedFile = new File([blob], file.name, {
                        type: 'image/jpeg', // Force JPEG for better compression
                        lastModified: Date.now(),
                    })

                    console.log(`[ImageCompression] Original: ${file.name}, ${(file.size / 1024 / 1024).toFixed(2)}MB, ${img.width}x${img.height}`)
                    console.log(`[ImageCompression] Compressed: ${compressedFile.name}, ${(compressedFile.size / 1024 / 1024).toFixed(2)}MB, ${width}x${height}`)
                    console.log(`[ImageCompression] Ratio: ${((1 - compressedFile.size / file.size) * 100).toFixed(2)}% reduction`)

                    resolve(compressedFile)
                },
                'image/jpeg',
                COMPRESSION_QUALITY
            )
        }

        img.onerror = (error) => {
            URL.revokeObjectURL(img.src)
            reject(error)
        }
    })
}
