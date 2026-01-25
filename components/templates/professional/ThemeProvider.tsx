'use client'

import { createContext, useContext, useEffect, useState, useRef } from 'react'

export type ColorScheme = 'ocean' | 'forest' | 'sunset'
export type ThemeMode = 'light' | 'dark'

interface ThemeContextType {
    colorScheme: ColorScheme
    setColorScheme: (scheme: ColorScheme) => void
    mode: ThemeMode
    setMode: (mode: ThemeMode) => void
    toggleMode: () => void
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ProfessionalThemeProvider({ children }: { children: React.ReactNode }) {
    const [colorScheme, setColorScheme] = useState<ColorScheme>('ocean')
    const [mode, setMode] = useState<ThemeMode>('light')
    const [mounted, setMounted] = useState(false)
    const wrapperRef = useRef<HTMLDivElement>(null)

    // Load saved preferences
    useEffect(() => {
        const savedScheme = localStorage.getItem('professional-scheme') as ColorScheme
        const savedMode = localStorage.getItem('professional-mode') as ThemeMode

        if (savedScheme) setColorScheme(savedScheme)
        if (savedMode) setMode(savedMode)
        else if (window.matchMedia('(prefers-color-scheme: dark)').matches) setMode('dark')

        setMounted(true)
    }, [])

    // Save preferences and update DOM
    useEffect(() => {
        if (!mounted) return

        localStorage.setItem('professional-scheme', colorScheme)
        localStorage.setItem('professional-mode', mode)

        // Base colors definition
        const colors = {
            ocean: {
                light: {
                    primary: '201 96% 32%', // #0284c7 (sky-600)
                    secondary: '189 94% 43%', // #06b6d4 (cyan-500)
                    background: '210 40% 98%', // slate-50
                    foreground: '215 25% 27%', // slate-800
                    muted: '210 40% 96.1%',
                    'muted-foreground': '215.4 16.3% 46.9%',
                    border: '214.3 31.8% 91.4%',
                    input: '214.3 31.8% 91.4%',
                    ring: '201 96% 32%',
                    radius: '0.75rem',
                    card: '210 40% 98%',
                    'card-foreground': '215 25% 27%',
                    popover: '0 0% 100%',
                    'popover-foreground': '215 25% 27%',
                },
                dark: {
                    primary: '199 89% 48%', // #0ea5e9 (sky-500)
                    secondary: '186 100% 50%', // #22d3ee (cyan-400)
                    background: '222 47% 11%', // slate-950
                    foreground: '210 40% 98%', // slate-50
                    muted: '217.2 32.6% 17.5%',
                    'muted-foreground': '215 20.2% 65.1%',
                    border: '217.2 32.6% 17.5%',
                    input: '217.2 32.6% 17.5%',
                    ring: '199 89% 48%',
                    radius: '0.75rem',
                    card: '222 47% 11%',
                    'card-foreground': '210 40% 98%',
                    popover: '222 47% 11%',
                    'popover-foreground': '210 40% 98%',
                }
            },
            forest: {
                light: {
                    primary: '158 64% 52%', // #10b981 (emerald-500)
                    secondary: '84 81% 44%', // #65a30d (lime-600)
                    background: '120 40% 99%', // mint-50-ish
                    foreground: '164 25% 20%', // dark green
                    muted: '150 20% 96%',
                    'muted-foreground': '160 10% 45%',
                    border: '150 20% 90%',
                    input: '150 20% 90%',
                    ring: '158 64% 52%',
                    radius: '0.75rem',
                    card: '120 40% 99%',
                    'card-foreground': '164 25% 20%',
                    popover: '120 40% 99%',
                    'popover-foreground': '164 25% 20%',
                },
                dark: {
                    primary: '158 64% 52%', // #10b981 (emerald-500)
                    secondary: '84 81% 44%', // lime-600
                    background: '164 45% 8%', // deep green black
                    foreground: '150 40% 98%',
                    muted: '164 30% 15%',
                    'muted-foreground': '158 20% 70%',
                    border: '164 30% 15%',
                    input: '164 30% 15%',
                    ring: '158 64% 52%',
                    radius: '0.75rem',
                    card: '164 45% 8%',
                    'card-foreground': '150 40% 98%',
                    popover: '164 45% 8%',
                    'popover-foreground': '150 40% 98%',
                }
            },
            sunset: {
                light: {
                    primary: '24 85% 58%', // orange-500
                    secondary: '270 95% 60%', // purple-500
                    background: '30 40% 99%',
                    foreground: '25 25% 20%',
                    muted: '30 20% 96%',
                    'muted-foreground': '25 10% 45%',
                    border: '30 20% 90%',
                    input: '30 20% 90%',
                    ring: '24 85% 58%',
                    radius: '0.75rem',
                    card: '30 40% 99%',
                    'card-foreground': '25 25% 20%',
                    popover: '30 40% 99%',
                    'popover-foreground': '25 25% 20%',
                },
                dark: {
                    primary: '24 95% 65%', // orange-400
                    secondary: '270 95% 70%', // purple-400
                    background: '20 40% 8%', // deep orange black
                    foreground: '30 40% 98%',
                    muted: '20 30% 15%',
                    'muted-foreground': '24 20% 70%',
                    border: '20 30% 15%',
                    input: '20 30% 15%',
                    ring: '24 95% 65%',
                    radius: '0.75rem',
                    card: '20 40% 8%',
                    'card-foreground': '30 40% 98%',
                    popover: '20 40% 8%',
                    'popover-foreground': '30 40% 98%',
                }
            }
        }

        const activeColors = colors[colorScheme][mode]

        // Apply colors to the local wrapper instead of root
        if (wrapperRef.current) {
            Object.entries(activeColors).forEach(([key, value]) => {
                wrapperRef.current!.style.setProperty(`--${key}`, value)
            })
        }

        // Handle global dark mode class for Tailwind utilities
        if (mode === 'dark') {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }

    }, [colorScheme, mode, mounted])

    const toggleMode = () => setMode(prev => prev === 'light' ? 'dark' : 'light')

    return (
        <ThemeContext.Provider value={{ colorScheme, setColorScheme, mode, setMode, toggleMode }}>
            <div
                ref={wrapperRef}
                className={`pro-theme-${colorScheme} ${mode} min-h-screen transition-colors duration-300 bg-background text-foreground professional-theme-wrapper`}
            >
                {children}
            </div>
        </ThemeContext.Provider>
    )
}

export const useProfessionalTheme = () => {
    const context = useContext(ThemeContext)
    if (!context) throw new Error('useProfessionalTheme must be used within ProfessionalThemeProvider')
    return context
}
