'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

interface FoliumLogoProps {
    className?: string
    variant?: 'default' | 'white' | 'gradient'
}

export function FoliumLogo({ className = '', variant = 'default' }: FoliumLogoProps) {
    const isGradient = variant === 'gradient'
    const isWhite = variant === 'white'

    return (
        <div className={`flex items-center gap-2 font-bold text-xl tracking-tight ${className}`}>
            <motion.div
                whileHover={{ rotate: 10, scale: 1.1 }}
                className={`w-8 h-8 rounded-lg flex items-center justify-center overflow-hidden ${isGradient ? 'bg-gradient-to-br from-indigo-500 to-purple-600' : isWhite ? 'bg-white' : 'bg-primary'
                    }`}
            >
                <Image
                    src="/assets/Folium_Logo_Icon.svg"
                    alt="Folium Logo"
                    width={24}
                    height={24}
                    className={`w-5 h-5 ${isWhite ? '' : 'brightness-0 invert'}`}
                />
            </motion.div>
            <span className={isGradient ? 'bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400' : isWhite ? 'text-white' : 'text-foreground'}>
                Folium
            </span>
        </div>
    )
}
