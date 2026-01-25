/**
 * Template Selector Component
 * 
 * Displays available templates with previews and selection
 */

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Palette, Minus, Zap, Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Template } from '@/lib/templates/types'

interface TemplateSelectorProps {
    templates: Template[]
    currentTemplate?: string
    onSelect: (templateId: string) => void
    showConfirm?: boolean
    isUpdating?: boolean
}

const categoryIcons: Record<string, any> = {
    creative: Palette,
    minimal: Minus,
    neon: Zap,
    professional: Palette, // Fallback for old state if cached
    modern: Minus // Fallback
}

export function TemplateSelector({
    templates,
    currentTemplate,
    onSelect,
    showConfirm = true,
    isUpdating = false
}: TemplateSelectorProps) {
    const [selectedTemplate, setSelectedTemplate] = useState(currentTemplate || 'professional')
    const [isSelecting, setIsSelecting] = useState(false)

    const handleSelect = (templateId: string) => {
        setSelectedTemplate(templateId)
        if (!showConfirm) {
            onSelect(templateId)
        }
    }

    const handleConfirm = () => {
        setIsSelecting(true)
        onSelect(selectedTemplate)
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center">
                <h2 className="text-4xl font-bold mb-4">Choose Your Template</h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                    Select a design that best represents your style. You can change this anytime.
                </p>
            </div>

            {/* Template Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {templates.map((template, index) => {
                    const isSelected = selectedTemplate === template.metadata.id
                    const Icon = categoryIcons[template.metadata.category]

                    return (
                        <motion.div
                            key={template.metadata.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card
                                className={`relative cursor-pointer transition-all duration-300 overflow-hidden ${isSelected
                                    ? 'ring-4 ring-primary shadow-2xl scale-105'
                                    : 'hover:shadow-xl hover:scale-102'
                                    }`}
                                onClick={() => handleSelect(template.metadata.id)}
                            >
                                {/* Selected Badge */}
                                {isSelected && (
                                    <div className="absolute top-4 right-4 z-10">
                                        <Badge className="bg-primary text-primary-foreground font-bold">
                                            <Check className="w-4 h-4 mr-1" />
                                            Selected
                                        </Badge>
                                    </div>
                                )}

                                {/* Preview Image */}
                                <div className="relative h-64 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900">
                                    <div
                                        className="absolute inset-0"
                                        style={{
                                            background: `linear-gradient(135deg, ${template.metadata.colors.primary}20, ${template.metadata.colors.secondary}20)`
                                        }}
                                    />

                                    {/* Icon */}
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div
                                            className="w-32 h-32 rounded-full flex items-center justify-center"
                                            style={{
                                                background: `linear-gradient(135deg, ${template.metadata.colors.primary}, ${template.metadata.colors.secondary})`
                                            }}
                                        >
                                            <Icon className="w-16 h-16 text-white" />
                                        </div>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <h3 className="text-2xl font-bold">{template.metadata.name}</h3>
                                        <Badge variant="outline" className="capitalize">
                                            {template.metadata.category}
                                        </Badge>
                                    </div>

                                    <p className="text-sm text-muted-foreground mb-4">
                                        {template.metadata.description}
                                    </p>

                                    {/* Features */}
                                    <div className="space-y-2">
                                        <p className="text-xs font-semibold text-muted-foreground uppercase">Features:</p>
                                        <ul className="space-y-1">
                                            {template.metadata.features.slice(0, 3).map((feature, idx) => (
                                                <li key={idx} className="text-sm flex items-start gap-2">
                                                    <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Color Preview */}
                                    <div className="mt-4 pt-4 border-t">
                                        <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">Colors:</p>
                                        <div className="flex gap-2">
                                            <div
                                                className="w-8 h-8 rounded-full border-2 border-white shadow"
                                                style={{ backgroundColor: template.metadata.colors.primary }}
                                                title="Primary"
                                            />
                                            <div
                                                className="w-8 h-8 rounded-full border-2 border-white shadow"
                                                style={{ backgroundColor: template.metadata.colors.secondary }}
                                                title="Secondary"
                                            />
                                            <div
                                                className="w-8 h-8 rounded-full border-2 border-white shadow"
                                                style={{ backgroundColor: template.metadata.colors.accent }}
                                                title="Accent"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    )
                })}
            </div>

            {/* Confirm Button */}
            {showConfirm && (
                <div className="flex justify-center pt-8">
                    <Button
                        size="lg"
                        onClick={handleConfirm}
                        disabled={isSelecting || isUpdating}
                        className="px-12 py-6 text-lg"
                    >
                        {isSelecting || isUpdating ? (
                            <>
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                                Applying Template...
                            </>
                        ) : (
                            'Continue with Selected Template'
                        )}
                    </Button>
                </div>
            )}
        </div>
    )
}
