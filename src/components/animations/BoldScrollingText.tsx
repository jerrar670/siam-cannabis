'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import styles from './BoldScrollingText.module.css'

interface BoldScrollingTextProps {
    phrase1: string
    phrase2: string
    theme?: 'red' | 'dark'
    textColor?: string
    outlineColor?: string
}

export function BoldScrollingText({
    phrase1,
    phrase2,
    theme = 'red',
    textColor,
    outlineColor
}: BoldScrollingTextProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const line1Ref = useRef<HTMLHeadingElement>(null)
    const line2Ref = useRef<HTMLHeadingElement>(null)

    useEffect(() => {
        const container = containerRef.current
        const line1 = line1Ref.current
        const line2 = line2Ref.current
        if (!container || !line1 || !line2) return

        const ctx = gsap.context(() => {
            // Create scroll-driven horizontal movement

            // Line 1 moves Left -> Right
            gsap.fromTo(line1,
                { x: '-20%' },
                {
                    x: '10%',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: container,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 1,
                    }
                }
            )

            // Line 2 moves Right -> Left
            gsap.fromTo(line2,
                { x: '10%' },
                {
                    x: '-20%',
                    ease: 'none',
                    scrollTrigger: {
                        trigger: container,
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: 1,
                    }
                }
            )

        }, container)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={containerRef}
            className={`${styles.container} ${styles[theme]}`}
            style={{
                '--text-color': textColor,
                '--outline-color': outlineColor
            } as React.CSSProperties}
        >
            <h2 ref={line1Ref} className={`${styles.text} ${styles.outline}`}>
                {phrase1}
            </h2>
            <h2 ref={line2Ref} className={styles.text}>
                {phrase2}
            </h2>
        </section>
    )
}
