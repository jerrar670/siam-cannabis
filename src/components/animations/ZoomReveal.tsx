'use client'

import { useEffect, useRef, ReactNode } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import styles from './ZoomReveal.module.css'

interface ZoomRevealProps {
    children?: ReactNode
    text: string
    topText?: string
    bottomText?: string
}

export function ZoomReveal({ children, text, topText, bottomText }: ZoomRevealProps) {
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
            // Timeline for the entire sequence
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: '+=400%', // Increased for slower zoom
                    pin: true,
                    scrub: 1,
                },
            })

            // Phase 1: Text zooms in (0 -> 1)
            // Stretches across the entire scroll interaction
            tl.fromTo(
                textEl,
                { scale: 1, opacity: 1 },
                { scale: 100, opacity: 0, duration: 1, ease: 'power2.in' },
                0
            )

            // Safeguard: Hide text completely after it disappears to prevent rendering artifacts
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

            // Phase 2: Overlay fades from black to Red (0.9 -> 1)
            // Happens right at the end of the zoom/scroll
            tl.fromTo(
                overlay,
                { backgroundColor: 'rgba(0, 0, 0, 1)' }, // Black
                { backgroundColor: '#ef4444', duration: 0.1, ease: 'none' }, // --primary Red
                0.9
            )

            // Phase 3: Content (Next Section) is revealed by unpinning
            // We removed the internal content fade-in since content is now external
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
