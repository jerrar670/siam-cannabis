'use client'

import { useEffect, useRef, ReactNode } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import styles from './ZoomRevealWhite.module.css'

interface ZoomRevealWhiteProps {
    children?: ReactNode
    text: string
    topText?: string
    bottomText?: string
}

export function ZoomRevealWhite({ children, text, topText, bottomText }: ZoomRevealWhiteProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)
    const topTextRef = useRef<HTMLDivElement>(null)
    const bottomTextRef = useRef<HTMLDivElement>(null)
    const contentRef = useRef<HTMLDivElement>(null)
    const overlayRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const container = containerRef.current
        const textEl = textRef.current
        const content = contentRef.current
        const overlay = overlayRef.current
        if (!container || !textEl || !content || !overlay) return

        const ctx = gsap.context(() => {
            // Timeline for the entire sequence - SAME AS DISCOVER
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: '+=400%', // Same as DISCOVER
                    pin: true,
                    scrub: 1, // Same as DISCOVER
                },
            })

            // Phase 1: Text zooms in (0 -> 1) - Same timing as DISCOVER
            tl.fromTo(
                textEl,
                { scale: 1, opacity: 1 },
                { scale: 100, opacity: 0, duration: 1, ease: 'power2.in' },
                0
            )

            // Hide text completely after it disappears
            tl.set(textEl, { display: 'none' }, 1)

            // Animate Top and Bottom text (Fade out and move away)
            const sideTexts = [topTextRef.current, bottomTextRef.current].filter(Boolean)
            if (sideTexts.length > 0) {
                tl.to(sideTexts, {
                    opacity: 0,
                    scale: 2,
                    duration: 0.5,
                    ease: 'power2.in'
                }, 0)
            }

            // Phase 2: Overlay fades from Red to WHITE (0.9 -> 1)
            tl.fromTo(
                overlay,
                { backgroundColor: '#ef4444' }, // Red
                { backgroundColor: '#ffffff', duration: 0.1, ease: 'none' }, // White
                0.9
            )

            // Phase 3: Content fades in
            tl.fromTo(
                content,
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 0.1, ease: 'power2.out' },
                0.95
            )

        }, container)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={containerRef} className={styles.container}>
            {/* Text that zooms */}
            <div ref={textRef} className={styles.text}>
                {topText && <div ref={topTextRef} className={styles.sideText}>{topText}</div>}
                {text}
                {bottomText && <div ref={bottomTextRef} className={styles.sideText}>{bottomText}</div>}
            </div>

            {/* Overlay for color transition */}
            <div ref={overlayRef} className={styles.overlay}></div>

            {/* Content revealed after zoom */}
            <div ref={contentRef} className={styles.content}>
                {children}
            </div>
        </section>
    )
}
