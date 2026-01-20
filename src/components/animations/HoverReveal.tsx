'use client'

import { useRef, useEffect, ReactNode } from 'react'
import { gsap } from '@/lib/gsap'

interface HoverRevealProps {
    children: ReactNode
    className?: string
    style?: React.CSSProperties
    onClick?: () => void
}

export function HoverReveal({ children, className = '', style, onClick }: HoverRevealProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const originalRef = useRef<HTMLSpanElement>(null)
    const duplicateRef = useRef<HTMLSpanElement>(null)

    useEffect(() => {
        const container = containerRef.current
        const original = originalRef.current
        const duplicate = duplicateRef.current

        if (!container || !original || !duplicate) return

        const ctx = gsap.context(() => {
            // Initial state
            gsap.set(duplicate, { y: '100%' })
            gsap.set(original, { y: 0 })

            // Hover animations
            container.addEventListener('mouseenter', () => {
                gsap.to(original, {
                    y: '-100%',
                    duration: 0.5,
                    ease: 'power3.out'
                })
                gsap.to(duplicate, {
                    y: '0%',
                    duration: 0.5,
                    ease: 'power3.out'
                })
            })

            container.addEventListener('mouseleave', () => {
                gsap.to(original, {
                    y: '0%',
                    duration: 0.5,
                    ease: 'power3.out'
                })
                gsap.to(duplicate, {
                    y: '100%',
                    duration: 0.5,
                    ease: 'power3.out'
                })
            })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <div
            ref={containerRef}
            className={`relative overflow-hidden cursor-pointer inline-flex flex-col h-[1em] leading-none ${className}`}
            style={style}
            onClick={onClick}
        >
            <span ref={originalRef} className="block relative">
                {children}
            </span>
            <span ref={duplicateRef} className="block absolute top-0 left-0 translate-y-full">
                {children}
            </span>
        </div>
    )
}
