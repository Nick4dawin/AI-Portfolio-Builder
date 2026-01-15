/**
 * Template Selection Page
 * 
 * Allows users to preview and select portfolio templates
 */

'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useUser } from '@clerk/nextjs'
import { TemplateSelector } from '@/components/TemplateSelector'
import { getAllTemplates } from '@/lib/templates/registry'
import { toast } from 'sonner'

export default function TemplatesPage() {
    const router = useRouter()
    const { user } = useUser()
    const [isUpdating, setIsUpdating] = useState(false)
    const [currentTemplate, setCurrentTemplate] = useState<string | undefined>(undefined)
    const [isLoading, setIsLoading] = useState(true)
    const templates = getAllTemplates()

    // Fetch current template
    useEffect(() => {
        const fetchCurrentTemplate = async () => {
            if (!user) return

            try {
                const response = await fetch('/api/template/current')
                if (response.ok) {
                    const data = await response.json()
                    setCurrentTemplate(data.selectedTemplate || 'professional')
                }
            } catch (error) {
                console.error('Error fetching current template:', error)
                setCurrentTemplate('professional')
            } finally {
                setIsLoading(false)
            }
        }

        fetchCurrentTemplate()
    }, [user])

    const handleSelectTemplate = async (templateId: string) => {
        if (!user) {
            router.push('/sign-in')
            return
        }

        try {
            setIsUpdating(true)
            toast.loading('Updating template...', { id: 'template-update' })

            // Update template via API
            const response = await fetch('/api/template/update', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ templateId }),
            })

            if (!response.ok) {
                const error = await response.json()
                throw new Error(error.error || 'Failed to update template')
            }

            // Show success and redirect to dashboard
            toast.success('Template updated successfully! 🎨', { id: 'template-update' })

            setTimeout(() => {
                router.push('/dashboard')
                router.refresh()
            }, 500)
        } catch (error) {
            console.error('Error updating template:', error)
            toast.error('Failed to update template. Please try again.', { id: 'template-update' })
        } finally {
            setIsUpdating(false)
        }
    }

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-lg text-muted-foreground">Loading templates...</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
            <div className="container mx-auto">
                <TemplateSelector
                    templates={templates}
                    currentTemplate={currentTemplate}
                    onSelect={handleSelectTemplate}
                    showConfirm={true}
                    isUpdating={isUpdating}
                />
            </div>
        </div>
    )
}
