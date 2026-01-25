/**
 * Photo Upload Component
 * 
 * Allows users to upload profile photo directly in dashboard
 */

'use client'

import { useState, useEffect } from 'react'
import { Upload, Image as ImageIcon, Loader2, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'

interface PhotoUploadProps {
    initialUrl?: string | null
    onComplete?: () => void
}

import { compressImage } from '@/lib/image-compression'
import { toast } from 'sonner'

export function PhotoUpload({ initialUrl, onComplete }: PhotoUploadProps) {
    const [photo, setPhoto] = useState<File | null>(null)
    const [preview, setPreview] = useState<string | null>(initialUrl || null)
    const [isUploading, setIsUploading] = useState(false)
    const [isUploaded, setIsUploaded] = useState(false)

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file && file.type.startsWith('image/')) {
            setPhoto(file)
            // Create preview
            const reader = new FileReader()
            reader.onloadend = () => {
                setPreview(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    // Update preview when initialUrl changes
    useEffect(() => {
        if (initialUrl && !photo) {
            setPreview(initialUrl)
        }
    }, [initialUrl, photo])

    const handleUpload = async () => {
        if (!photo) return

        setIsUploading(true)

        try {
            // key step: compress if needed
            let fileToUpload = photo
            try {
                if (photo.size > 5 * 1024 * 1024) {
                    toast.info('Compressing large image...')
                    fileToUpload = await compressImage(photo)
                }
            } catch (err) {
                console.error('Compression error:', err)
                toast.error('Failed to compress image. Uploading original.')
            }

            const formData = new FormData()
            formData.append('photo', fileToUpload)

            const response = await fetch('/api/profile/upload-photo', {
                method: 'POST',
                body: formData
            })

            if (response.ok) {
                setIsUploaded(true)
                toast.success('Photo uploaded successfully')
                setTimeout(() => {
                    onComplete?.()
                }, 1500)
            } else {
                const errorText = await response.text() // try to get error details
                console.error('Upload fail details:', errorText)

                // If still 413 despite compression attempt (unlikely but possible)
                if (response.status === 413) {
                    toast.error('Image is still too large. Please choose a smaller file.')
                } else {
                    toast.error('Failed to upload photo')
                }
            }
        } catch (error) {
            console.error('Upload failed:', error)
            toast.error('An error occurred during upload')
        } finally {
            setIsUploading(false)
        }
    }

    if (isUploaded) {
        return (
            <div className="text-center p-6 space-y-4">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                </div>
                <div>
                    <h3 className="text-xl font-bold text-green-700">Photo Uploaded!</h3>
                    <p className="text-sm text-muted-foreground">Your profile photo has been updated</p>
                </div>
            </div>
        )
    }

    if (preview) {
        return (
            <div className="space-y-4">
                <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden border-4 border-primary">
                    <Image src={preview} alt="Preview" fill className="object-cover" />
                </div>
                <div className="flex gap-2 justify-center">
                    <Button onClick={handleUpload} disabled={isUploading}>
                        {isUploading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Uploading...
                            </>
                        ) : (
                            'Upload Photo'
                        )}
                    </Button>
                    <Button variant="outline" onClick={() => {
                        setPhoto(null)
                        setPreview(null)
                    }}>
                        Change
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <label className="cursor-pointer">
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 hover:border-primary/50 transition-colors text-center">
                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <ImageIcon className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="font-medium mb-1">Click to upload photo</p>
                    <p className="text-sm text-muted-foreground">JPG, PNG up to 5MB</p>
                </div>
                <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoChange}
                />
            </label>
        </div>
    )
}
