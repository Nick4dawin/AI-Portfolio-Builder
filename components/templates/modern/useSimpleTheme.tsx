'use client'

import { useState, useEffect } from 'react'

export function useSimpleTheme() {
    const [isDark, setIsDark] = useState(false)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        const saved = localStorage.getItem('modern-theme-dark') === 'true'
        setIsDark(saved)
        if (saved) {
            document.documentElement.classList.add('dark')
        }
        setMounted(true)
    }, [])

    const toggleTheme = () => {
        const newIsDark = !isDark
        setIsDark(newIsDark)
        localStorage.setItem('modern-theme-dark', String(newIsDark))

        if (newIsDark) {
            document.documentElement.classList.add('dark')
        } else {
            document.documentElement.classList.remove('dark')
        }
    }

    return { isDark, toggleTheme, mounted }
}
