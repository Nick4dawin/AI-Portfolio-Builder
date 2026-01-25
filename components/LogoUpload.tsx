'use client'

import { useState } from 'react'
import { Upload, Image as ImageIcon, Loader2, Check, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import { toast } from 'sonner'

import { compressImage } from '@/lib/image-compression'

interface LogoUploadProps {
    initialUrl?: string
    onUpload: (url: string) => void
    label?: string
}

export function LogoUpload({ initialUrl, onUpload, label = 'Upload Logo' }: LogoUploadProps) {
    const [preview, setPreview] = useState<string | null>(initialUrl || null)
    const [isUploading, setIsUploading] = useState(false)

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        if (!file.type.startsWith('image/')) {
            toast.error('Please select an image file')
            return
        }

        // Create local preview
        const reader = new FileReader()
        reader.onloadend = () => {
            setPreview(reader.result as string)
        }
        reader.readAsDataURL(file)

        // Upload immediately
        setIsUploading(true)

        try {
            // Compress if needed
            let fileToUpload = file
            try {
                if (file.size > 5 * 1024 * 1024) {
                    toast.info('Compressing large logo...')
                    fileToUpload = await compressImage(file)
                }
            } catch (err) {
                console.error('Compression error:', err)
                toast.error('Failed to compress logo. Trying original.')
            }

            const formData = new FormData()
            formData.append('file', fileToUpload)

            const response = await fetch('/api/portfolio/upload-logo', {
                method: 'POST',
                body: formData
            })

            if (response.ok) {
                const data = await response.json()
                onUpload(data.url)
                toast.success('Logo uploaded successfully')
            } else {
                const errorText = await response.text()
                if (response.status === 413) {
                    toast.error('Logo is too large even after compression.')
                } else {
                    toast.error('Failed to upload logo')
                }
                setPreview(initialUrl || null) // Revert on failure
            }
        } catch (error) {
            console.error('Upload failed:', error)
            toast.error('Upload failed')
            setPreview(initialUrl || null)
        } finally {
            setIsUploading(false)
        }
    }

    const handleRemove = () => {
        setPreview(null)
        onUpload('')
    }

    return (
        <div className="space-y-2">
            {label && <p className="text-sm font-medium">{label}</p>}

            <div className="flex items-start gap-4">
                {preview ? (
                    <div className="relative group">
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden border bg-muted">
                            <Image src={preview} alt="Logo preview" fill className="object-contain p-2" />
                        </div>
                        <button
                            onClick={handleRemove}
                            className="absolute -top-2 -right-2 bg-destructive text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                            type="button"
                        >
                            <X className="w-3 h-3" />
                        </button>
                    </div>
                ) : (
                    <label className="cursor-pointer">
                        <div className="w-24 h-24 border-2 border-dashed border-muted-foreground/25 rounded-lg flex flex-col items-center justify-center hover:border-primary/50 transition-colors bg-muted/30">
                            {isUploading ? (
                                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                            ) : (
                                <>
                                    <Upload className="w-6 h-6 text-muted-foreground mb-1" />
                                    <span className="text-xs text-muted-foreground">Upload</span>
                                </>
                            )}
                        </div>
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handleFileChange}
                            disabled={isUploading}
                        />
                    </label>
                )}
            </div>
        </div>
    )
}
