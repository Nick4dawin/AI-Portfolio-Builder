'use client'

import { motion, useSpring, useTransform } from 'framer-motion'
import { useEffect } from 'react'

interface CountingNumberProps {
    value: number
    duration?: number
    className?: string
    prefix?: string
    suffix?: string
}

export function CountingNumber({ value, duration = 2, className = '', prefix = '', suffix = '' }: CountingNumberProps) {
    const spring = useSpring(0, { duration: duration * 1000, bounce: 0 })
    const display = useTransform(spring, (current) => Math.round(current).toLocaleString())

    useEffect(() => {
        spring.set(value)
    }, [spring, value])

    return (
        <span className={className}>
            {prefix}
            <motion.span>{display}</motion.span>
            {suffix}
        </span>
    )
}
