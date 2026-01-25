'use client'

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ReactNode, MouseEvent } from 'react'

interface TiltCardProps {
    children: ReactNode
    className?: string
}

export function TiltCard({ children, className = '' }: TiltCardProps) {
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 })
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 })

    function onMouseMove(event: MouseEvent<HTMLDivElement>) {
        const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
        const xPos = event.clientX - left
        const yPos = event.clientY - top

        const xPct = xPos / width - 0.5
        const yPct = yPos / height - 0.5

        x.set(xPct)
        y.set(yPct)
    }

    function onMouseLeave() {
        x.set(0)
        y.set(0)
    }

    const rotateX = useTransform(mouseY, [-0.5, 0.5], [10, -10])
    const rotateY = useTransform(mouseX, [-0.5, 0.5], [-10, 10])
    const brightness = useTransform(mouseY, [-0.5, 0.5], [1.1, 0.9])

    return (
        <motion.div
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
            }}
            className={`perspective-1000 ${className}`}
        >
            <motion.div
                style={{
                    filter: useTransform(brightness, (b) => `brightness(${b})`),
                    transform: 'translateZ(20px)',
                }}
                className="h-full w-full"
            >
                {children}
            </motion.div>
        </motion.div>
    )
}
