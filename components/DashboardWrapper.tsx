'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface DashboardWrapperProps {
    children: ReactNode
    className?: string
}

export function DashboardWrapper({ children, className }: DashboardWrapperProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className={className}
        >
            {children}
        </motion.div>
    )
}
