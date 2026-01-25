'use client'

import { Moon, Sun, Monitor, Circle, Check } from 'lucide-react'
import { useProfessionalTheme } from './ThemeProvider'
import { motion, AnimatePresence } from 'framer-motion'

export function ThemeControls() {
    const { mode: theme, setMode: setTheme, colorScheme, setColorScheme } = useProfessionalTheme()

    const schemes = [
        { id: 'ocean', name: 'Ocean', color: '#0ea5e9' },
        { id: 'forest', name: 'Forest', color: '#10b981' },
        { id: 'sunset', name: 'Sunset', color: '#f97316' },
    ]

    return (
        <div className="bg-background border border-border rounded-2xl shadow-xl overflow-hidden min-w-[240px] p-4">
            {/* Color Scheme Selector */}
            <div className="mb-6">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    Color Scheme
                </h3>
                <div className="grid grid-cols-3 gap-2">
                    {schemes.map((scheme) => (
                        <button
                            key={scheme.id}
                            onClick={() => setColorScheme(scheme.id as any)}
                            className={`flex flex-col items-center gap-2 p-2 rounded-lg border transition-all ${colorScheme === scheme.id
                                ? 'bg-primary/10 border-primary text-primary'
                                : 'bg-transparent border-transparent hover:bg-secondary/10'
                                }`}
                            aria-label={`Select ${scheme.name} scheme`}
                        >
                            <div
                                className="w-6 h-6 rounded-full shadow-sm"
                                style={{ backgroundColor: scheme.color }}
                            />
                            <span className="text-xs font-medium">{scheme.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Theme Mode Selector */}
            <div>
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                    Appearance
                </h3>
                <div className="flex bg-secondary/10 rounded-lg p-1">
                    <button
                        onClick={() => setTheme('light')}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all ${theme === 'light'
                            ? 'bg-background text-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        <Sun className="w-4 h-4" />

                    </button>
                    <button
                        onClick={() => setTheme('dark')}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-md text-sm font-medium transition-all ${theme === 'dark'
                            ? 'bg-background text-foreground shadow-sm'
                            : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        <Moon className="w-4 h-4" />

                    </button>
                </div>
            </div>
        </div>
    )
}
