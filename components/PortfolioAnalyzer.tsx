'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertCircle, AlertTriangle, CheckCircle2, Eye, EyeOff, ExternalLink } from 'lucide-react'
import { Button } from './ui/button'
import { getMissingElements, type MissingElement } from '@/lib/portfolio-score'

interface PortfolioAnalyzerProps {
    portfolioData: any
}

/**
 * Portfolio Analyzer Component
 * 
 * Floating toggle that shows missing elements and recommendations
 */
export function PortfolioAnalyzer({ portfolioData }: PortfolioAnalyzerProps) {
    const [isOpen, setIsOpen] = useState(false)
    const missingElements = getMissingElements(portfolioData)

    // Group by section
    const groupedBySection = missingElements.reduce((acc, element) => {
        if (!acc[element.section]) {
            acc[element.section] = []
        }
        acc[element.section].push(element)
        return acc
    }, {} as Record<string, MissingElement[]>)

    // Count by priority
    const criticalCount = missingElements.filter(e => e.priority === 'critical').length
    const recommendedCount = missingElements.filter(e => e.priority === 'recommended').length

    const getPriorityIcon = (priority: string) => {
        switch (priority) {
            case 'critical':
                return <AlertCircle className="w-4 h-4 text-red-500" />
            case 'recommended':
                return <AlertTriangle className="w-4 h-4 text-yellow-500" />
            default:
                return <CheckCircle2 className="w-4 h-4 text-blue-500" />
        }
    }

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'critical':
                return 'border-red-500/20 bg-red-500/5'
            case 'recommended':
                return 'border-yellow-500/20 bg-yellow-500/5'
            default:
                return 'border-blue-500/20 bg-blue-500/5'
        }
    }

    return (
        <>
            {/* Floating Toggle Button */}
            <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="fixed bottom-6 right-6 z-50"
            >
                <Button
                    onClick={() => setIsOpen(!isOpen)}
                    size="lg"
                    className="rounded-full shadow-lg h-14 px-6 gap-2"
                    variant={isOpen ? 'secondary' : 'default'}
                >
                    {isOpen ? (
                        <>
                            <EyeOff className="w-5 h-5" />
                            <span>Hide Analysis</span>
                        </>
                    ) : (
                        <>
                            <Eye className="w-5 h-5" />
                            <span>Analyze Portfolio</span>
                            {missingElements.length > 0 && (
                                <span className="ml-1 px-2 py-0.5 bg-primary-foreground text-primary text-xs font-bold rounded-full">
                                    {missingElements.length}
                                </span>
                            )}
                        </>
                    )}
                </Button>
            </motion.div>

            {/* Analysis Panel */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: 400 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 400 }}
                        transition={{ type: 'spring', damping: 25 }}
                        className="fixed top-20 right-6 bottom-24 w-96 bg-card border-2 rounded-2xl shadow-2xl z-40 overflow-hidden flex flex-col"
                    >
                        {/* Header */}
                        <div className="p-6 border-b bg-muted/30">
                            <h3 className="text-2xl font-bold mb-2">Portfolio Analysis</h3>
                            <p className="text-sm text-muted-foreground">
                                {missingElements.length === 0
                                    ? 'Your portfolio is complete! 🎉'
                                    : `${missingElements.length} item${missingElements.length > 1 ? 's' : ''} to improve your portfolio`}
                            </p>

                            {/* Priority Summary */}
                            {missingElements.length > 0 && (
                                <div className="flex gap-4 mt-4">
                                    {criticalCount > 0 && (
                                        <div className="flex items-center gap-2 text-sm">
                                            <AlertCircle className="w-4 h-4 text-red-500" />
                                            <span className="text-red-500 font-semibold">{criticalCount} Critical</span>
                                        </div>
                                    )}
                                    {recommendedCount > 0 && (
                                        <div className="flex items-center gap-2 text-sm">
                                            <AlertTriangle className="w-4 h-4 text-yellow-500" />
                                            <span className="text-yellow-500 font-semibold">{recommendedCount} Recommended</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {missingElements.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                                    <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
                                    <h4 className="text-lg font-semibold mb-2">All Set!</h4>
                                    <p className="text-sm text-muted-foreground">
                                        Your portfolio has all the essential elements.
                                    </p>
                                </div>
                            ) : (
                                Object.entries(groupedBySection).map(([section, elements]) => (
                                    <div key={section}>
                                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-primary" />
                                            {section}
                                        </h4>
                                        <div className="space-y-3">
                                            {elements.map((element, idx) => (
                                                <motion.div
                                                    key={idx}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ delay: idx * 0.05 }}
                                                    className={`p-4 border-2 rounded-lg ${getPriorityColor(element.priority)}`}
                                                >
                                                    <div className="flex items-start gap-3">
                                                        {getPriorityIcon(element.priority)}
                                                        <div className="flex-1">
                                                            <h5 className="font-medium text-sm mb-1">{element.item}</h5>
                                                            <p className="text-xs text-muted-foreground mb-3">
                                                                {element.description}
                                                            </p>
                                                            <Button
                                                                asChild
                                                                size="sm"
                                                                variant="outline"
                                                                className="h-7 text-xs"
                                                            >
                                                                <a
                                                                    href={element.studioLink}
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                    className="flex items-center gap-1"
                                                                >
                                                                    <span>Edit in Dashboard</span>
                                                                    <ExternalLink className="w-3 h-3" />
                                                                </a>
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
