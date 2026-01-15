import type { Template } from './types'

// Template imports
import { professionalTemplate } from '@/components/templates/professional'
import { modernTemplate } from '@/components/templates/modern'
import { creativeTemplate } from '@/components/templates/creative'

/**
 * Registry of all available templates
 * Add new templates to this object to make them selectable
 */
export const templateRegistry: Record<string, Template> = {
    professional: professionalTemplate,
    modern: modernTemplate,
    creative: creativeTemplate,
}

/**
 * Get a specific template by ID
 * Falls back to professional template if not found
 */
export function getTemplate(id: string): Template | null {
    return templateRegistry[id] || templateRegistry.professional || null
}

/**
 * Get all available templates
 */
export function getAllTemplates(): Template[] {
    return Object.values(templateRegistry)
}

/**
 * Get template metadata only (for selection UI)
 */
export function getTemplateMetadata() {
    return getAllTemplates().map(t => t.metadata)
}

/**
 * Check if a template exists
 */
export function templateExists(id: string): boolean {
    return id in templateRegistry
}
