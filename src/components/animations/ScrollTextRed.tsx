'use client'

import { useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { gsap } from '@/lib/gsap'
import { Particles } from '../three/Particles'
import styles from './ScrollTextRed.module.css'

interface SideItem {
    subtitle: string
    description: string
}

interface ScrollTextRedProps {
    lines: string[]
    sideItems?: SideItem[]
}

export function ScrollTextRed({ lines, sideItems = [] }: ScrollTextRedProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const linesRef = useRef<HTMLDivElement>(null)
    const sideContentRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const container = containerRef.current
        const linesEl = linesRef.current
        const sideContent = sideContentRef.current
        if (!container || !linesEl) return

        const ctx = gsap.context(() => {
            // Main Pinning & Scrub Timeline
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: '+=1000%', // Reduced from 1800% to make it faster
                    pin: true,
                    scrub: 1,
                }
            })

            // 1. LEFT SIDE ANIMATION
            const textLines = linesEl.querySelectorAll(`.${styles.line}`)
            textLines.forEach((line, i) => {
                gsap.set(line, { opacity: 0, x: -50 })
                tl.to(line, {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    ease: 'power3.out',
                }, i * 0.5)
            })

            // 2. RIGHT SIDE ANIMATION
            if (sideContent && sideItems.length > 0) {
                const items = sideContent.querySelectorAll(`.${styles.sideItem}`)
                const textLines = linesEl.querySelectorAll(`.${styles.line}`)
                const windowHeight = window.innerHeight

                // Initial setup for items
                gsap.set(items, {
                    y: -windowHeight * 0.6,
                    opacity: 0
                })

                // Initial setup for Lines: TRANSPARENT OUTLINE (THEME SPECIFIC)
                gsap.set(textLines, { color: 'transparent' })

                // Calculate when text finishes appearing
                // Last line starts at: (lines.length - 1) * 0.5
                // Duration is 1
                // So finish time is: (lines.length - 1) * 0.5 + 1
                const textFinishTime = (lines.length * 0.5) + 0.5
                const BUFFER = 0.5 // Extra pause before side content starts
                const SIDE_START_DELAY = textFinishTime + BUFFER

                items.forEach((item, index) => {
                    const startTime = SIDE_START_DELAY + (index * 2)
                    const line = textLines[index]

                    // Phase 1: Enter
                    tl.to(item, {
                        y: 0,
                        opacity: 1,
                        duration: 2,
                        ease: 'none',
                    }, startTime)

                    // Phase 1.5: HIGHLIGHT LEFT WORD (RED FILL)
                    if (line) {
                        tl.to(line, {
                            color: '#ef4444', // RED FILL
                            duration: 0.5,
                            ease: 'power2.out'
                        }, startTime + 1.5)
                    }

                    // Phase 2: Leave
                    tl.to(item, {
                        y: windowHeight * 0.6,
                        opacity: 0,
                        duration: 2,
                        ease: 'none'
                    }, startTime + 2)

                    // Phase 2.5: DIM LEFT WORD (BACK TO TRANSPARENT)
                    if (line) {
                        tl.to(line, {
                            color: 'transparent',
                            duration: 0.5,
                            ease: 'power2.in'
                        }, startTime + 3.5)
                    }
                })
            } // Close if statement

        }, container)

        return () => ctx.revert()
    }, [lines, sideItems])

    return (
        <section ref={containerRef} className={styles.container}>
            {/* PARTICLES BACKGROUND (Page 7 Stars) */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
                <Canvas camera={{ position: [0, 0, 5], fov: 75 }} gl={{ alpha: true }} style={{ background: 'transparent' }}>
                    <Particles count={600} />
                </Canvas>
            </div>

            <div className={styles.inner}>
                {/* Main scrolling text - LEFT SIDE */}
                <div ref={linesRef} className={styles.textBlock}>
                    {lines.map((line, i) => (
                        <div key={i} className={styles.line}>
                            {line}
                        </div>
                    ))}
                </div>

                {/* Side content - RIGHT SIDE */}
                {sideItems.length > 0 && (
                    <div ref={sideContentRef} className={styles.sideContent}>
                        {sideItems.map((item, i) => (
                            <div key={i} className={styles.sideItem}>
                                <h3 className={styles.subtitle}>{item.subtitle}</h3>
                                <p className={styles.description}>{item.description}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Decorative vertical line (RED) */}
            <div className={styles.verticalLine}></div>
        </section>
    )
}
