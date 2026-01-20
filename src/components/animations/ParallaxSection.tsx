'use client'

import { useEffect, useRef, ReactNode } from 'react'
import { gsap } from '@/lib/gsap'
import styles from './ParallaxSection.module.css'

interface ParallaxSectionProps {
    children: ReactNode
    speed?: number
}

export function ParallaxSection({ children, speed = 0.3 }: ParallaxSectionProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const container = containerRef.current
        const content = contentRef.current
        if (!container || !content) return

        const ctx = gsap.context(() => {
            gsap.to(content, {
                y: () => window.innerHeight * speed * -1,
                ease: 'none',
                scrollTrigger: {
                    trigger: container,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                },
            })
        }, container)

        return () => ctx.revert()
    }, [speed])

    return (
        <div ref={containerRef} className={styles.container}>
            <div ref={contentRef} className={styles.content}>
                {children}
            </div>
        </div>
    )
}
