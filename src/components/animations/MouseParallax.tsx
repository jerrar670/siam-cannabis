'use client'

import { useRef, useEffect } from 'react'
import { gsap } from '@/lib/gsap'

interface MouseParallaxProps {
    children: React.ReactNode
    factor?: number // Movement strength (e.g., 0.1 for subtle, 0.5 for strong)
    className?: string
}

export function MouseParallax({ children, factor = 0.05, className = '' }: MouseParallaxProps) {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!containerRef.current) return

            const { innerWidth, innerHeight } = window
            const x = (e.clientX / innerWidth - 0.5) * 2 // -1 to 1
            const y = (e.clientY / innerHeight - 0.5) * 2 // -1 to 1

            // Move duplicate direction? Or opposite? Lando site moves opposite.
            // If mouse moves right (x > 0), element moves left (x < 0).
            const moveX = x * innerWidth * factor * -1
            const moveY = y * innerHeight * factor * -1

            gsap.to(containerRef.current, {
                x: moveX,
                y: moveY,
                duration: 1,
                ease: 'power2.out',
                overwrite: 'auto'
            })
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [factor])

    return (
        <div ref={containerRef} className={`${className} will-change-transform`}>
            {children}
        </div>
    )
}
