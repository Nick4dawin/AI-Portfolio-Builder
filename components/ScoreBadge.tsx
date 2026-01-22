'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, AlertCircle, AlertTriangle } from 'lucide-react'

interface ScoreBadgeProps {
    score: number
    size?: 'sm' | 'md' | 'lg'
    showLabel?: boolean
}

/**
 * Score Badge Component
 * 
 * Displays portfolio completeness score with color-coding
 */
export function ScoreBadge({ score, size = 'md', showLabel = false }: ScoreBadgeProps) {
    // Determine color based on score
    const getColor = () => {
        if (score < 50) return {
            bg: 'bg-red-500',
            text: 'text-red-500',
            border: 'border-red-500',
            icon: AlertCircle
        }
        if (score < 70) return {
            bg: 'bg-yellow-500',
            text: 'text-yellow-500',
            border: 'border-yellow-500',
            icon: AlertTriangle
        }
        if (score < 90) return {
            bg: 'bg-primary',
            text: 'text-primary',
            border: 'border-primary',
            icon: CheckCircle2
        }
        return {
            bg: 'bg-green-500',
            text: 'text-green-500',
            border: 'border-green-500',
            icon: CheckCircle2
        }
    }

    const getLevel = () => {
        if (score < 50) return 'Needs Attention'
        if (score < 70) return 'Getting Started'
        if (score < 90) return 'Looking Good'
        return 'Excellent!'
    }

    const color = getColor()
    const Icon = color.icon
    const level = getLevel()

    // Size variants
    const sizeClasses = {
        sm: 'w-12 h-12 text-xs',
        md: 'w-16 h-16 text-sm',
        lg: 'w-20 h-20 text-base'
    }

    const iconSizes = {
        sm: 'w-3 h-3',
        md: 'w-4 h-4',
        lg: 'w-5 h-5'
    }

    const fontSizes = {
        sm: 'text-xs',
        md: 'text-sm',
        lg: 'text-base'
    }

    return (
        <div className="flex items-center gap-2">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="relative"
            >
                {/* Circular progress background */}
                <svg
                    className={`${sizeClasses[size]} transform -rotate-90`}
                    viewBox="0 0 100 100"
                >
                    {/* Background circle */}
                    <circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        className="text-muted/30"
                    />
                    {/* Progress circle */}
                    <motion.circle
                        cx="50"
                        cy="50"
                        r="45"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="8"
                        strokeLinecap="round"
                        className={color.text}
                        strokeDasharray={`${2 * Math.PI * 45}`}
                        initial={{ strokeDashoffset: 2 * Math.PI * 45 }}
                        animate={{ strokeDashoffset: 2 * Math.PI * 45 * (1 - score / 100) }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                    />
                </svg>

                {/* Score text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={`font-bold ${color.text} ${fontSizes[size]}`}>
                        {score}%
                    </span>
                </div>
            </motion.div>

            {showLabel && (
                <div className="flex flex-col">
                    <div className="flex items-center gap-1">
                        <Icon className={`${iconSizes[size]} ${color.text}`} />
                        <span className={`text-sm font-semibold ${color.text}`}>{level}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">Profile Score</span>
                </div>
            )}
        </div>
    )
}

/**
 * Score Badge with Tooltip
 * Shows detailed breakdown on hover
 */
interface ScoreBadgeWithTooltipProps extends ScoreBadgeProps {
    categories?: Array<{
        name: string
        score: number
        maxScore: number
    }>
    align?: 'left' | 'right'
}

export function ScoreBadgeWithTooltip({ score, categories, size = 'md', showLabel, align = 'right' }: ScoreBadgeWithTooltipProps) {
    return (
        <div className="group relative">
            <ScoreBadge score={score} size={size} showLabel={showLabel} />

            {/* Tooltip */}
            {categories && (
                <div className={`absolute top-full mt-2 w-64 p-4 bg-popover border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 ${align === 'left' ? 'left-0' : 'right-0'
                    }`}>
                    <div className="space-y-3">
                        <div>
                            <h4 className="font-semibold mb-1">Portfolio Completeness</h4>
                            <p className="text-xs text-muted-foreground">
                                {score < 50 && 'Your portfolio needs more content to stand out.'}
                                {score >= 50 && score < 70 && 'Good start! Keep adding content.'}
                                {score >= 70 && score < 90 && 'Your portfolio looks great!'}
                                {score >= 90 && 'Excellent! Your portfolio is complete.'}
                            </p>
                        </div>

                        <div className="space-y-2">
                            {categories.map(cat => {
                                const percent = Math.round((cat.score / cat.maxScore) * 100)
                                return (
                                    <div key={cat.name}>
                                        <div className="flex justify-between text-xs mb-1">
                                            <span>{cat.name}</span>
                                            <span className="text-muted-foreground">{percent}%</span>
                                        </div>
                                        <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-primary transition-all duration-500"
                                                style={{ width: `${percent}%` }}
                                            />
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
