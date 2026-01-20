'use client'

import { useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { gsap } from '@/lib/gsap'
import { Particles } from '../three/Particles'
import styles from './ScrollText.module.css'

interface SideItem {
    subtitle: string
    description: string
}

interface ScrollTextProps {
    lines: string[]
    sideItems?: SideItem[]
    theme?: 'default' | 'outline-red'
    heroOverlay?: React.ReactNode // NEW: Optional Hero Overlay
}

export function ScrollText({ lines, sideItems = [], theme = 'default', heroOverlay }: ScrollTextProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const linesRef = useRef<HTMLDivElement>(null)
    const sideContentRef = useRef<HTMLDivElement>(null)
    const heroRef = useRef<HTMLDivElement>(null) // Ref for the overlay

    useEffect(() => {
        const container = containerRef.current
        const linesEl = linesRef.current
        const sideContent = sideContentRef.current
        if (!container || !linesEl) return

        const ctx = gsap.context(() => {
            // Determine extra duration if hero exists
            // We want a slow continuous fade (e.g., 8 'seconds' of scrub time to fill the gap)
            const HERO_DURATION = heroOverlay ? 8 : 0
            // We want NO dead zone now - text starts immediately when stars are visible
            const DEAD_ZONE = 0

            // Total timeline duration reference
            const START_DELAY = HERO_DURATION + DEAD_ZONE

            // If Hero exists, we add massive scroll distance to accommodate the slow feel
            // Base 400 + 1000 for the hero/pause sequence
            const totalScroll = 400 + (heroOverlay ? 1000 : 0)

            // Main Pinning & Scrub Timeline
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: `+=${totalScroll}%`,
                    pin: true,
                    scrub: 1,
                }
            })

            // 0. HERO FADE OUT (If present)
            if (heroOverlay && heroRef.current) {
                // Ensure Hero starts visible
                gsap.set(heroRef.current, { opacity: 1, pointerEvents: 'auto' })

                tl.to(heroRef.current, {
                    opacity: 0,
                    scale: 0.8, // More visible zoom out
                    // filter: 'blur(15px)', REMOVED BLUR per user request
                    duration: HERO_DURATION,
                    ease: 'power1.inOut',
                    onComplete: () => {
                        if (heroRef.current) heroRef.current.style.pointerEvents = 'none'
                    }
                }, 0)
            }

            // 1. LEFT SIDE ANIMATION
            const textLines = linesEl.querySelectorAll(`.${styles.line}`)
            textLines.forEach((line, i) => {
                // Initial state
                gsap.set(line, { opacity: 0, x: -50 })

                tl.to(line, {
                    opacity: 1,
                    x: 0,
                    duration: 1,
                    ease: 'power3.out',
                }, START_DELAY + (i * 0.5)) // Start AFTER Hero + Dead Zone
            })

            // 2. RIGHT SIDE ANIMATION
            if (sideContent && sideItems.length > 0) {
                const items = sideContent.querySelectorAll(`.${styles.sideItem}`)
                // Reuse textLines for highlighting effect

                const windowHeight = window.innerHeight

                gsap.set(items, {
                    y: -windowHeight * 0.6,
                    opacity: 0
                })

                if (theme !== 'outline-red') {
                    gsap.set(textLines, { color: '#333' })
                }

                // Calculate when text finishes appearing to offset side content
                // Text starts at START_DELAY. Last line starts at START_DELAY + (lines.length-1)*0.5.
                // Ends at START_DELAY + (lines.length-1)*0.5 + 1.
                const textFinishTime = START_DELAY + (lines.length * 0.5) + 0.5
                const BUFFER = 0.5
                const SIDE_START_DELAY = textFinishTime + BUFFER

                items.forEach((item, index) => {
                    const startTime = SIDE_START_DELAY + (index * 2) // Shift by SIDE_START_DELAY
                    const line = textLines[index]

                    // Enter
                    tl.to(item, {
                        y: 0,
                        opacity: 1,
                        duration: 2,
                        ease: 'none',
                    }, startTime)

                    // Highlight Left Word
                    if (line) {
                        // Different highlight color based on theme
                        const highlightColor = theme === 'outline-red' ? '#ff4444' : '#ffffff' // Red or White

                        tl.to(line, {
                            color: highlightColor,
                            duration: 0.5,
                            ease: 'power2.out'
                        }, startTime + 1.5)
                    }

                    // Leave
                    tl.to(item, {
                        y: windowHeight * 0.6,
                        opacity: 0,
                        duration: 2,
                        ease: 'none'
                    }, startTime + 2)

                    // Dim Left Word
                    if (line) {
                        const dimColor = theme === 'outline-red' ? 'transparent' : '#333'

                        tl.to(line, {
                            color: dimColor,
                            duration: 0.5,
                            ease: 'power2.in'
                        }, startTime + 3.5)
                    }
                })
            }

        }, container)

        return () => ctx.revert()
    }, [lines, sideItems, theme, heroOverlay])

    return (
        <section ref={containerRef} className={`${styles.container} ${theme === 'outline-red' ? styles.outlineRed : ''}`}>
            {/* PARTICLES BACKGROUND (Page 2 Stars) */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1, pointerEvents: 'none' }}>
                <Canvas camera={{ position: [0, 0, 5], fov: 75 }} gl={{ alpha: true }} style={{ background: 'transparent' }}>
                    <Particles count={theme === 'outline-red' ? 600 : 400} />
                </Canvas>
            </div>

            {/* HERO OVERLAY (Absolute on top) */}
            {heroOverlay && (
                <div
                    ref={heroRef}
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        zIndex: 50, // Covers stars (z=1), but Text (z=60) is higher
                        backgroundColor: '#f5f5f5', // Opaque to hide stars
                    }}
                >
                    {/* Spline Removed per user feedback */}
                    {/* Content Overlay (Text) */}
                    <div style={{ position: 'relative', zIndex: 10, width: '100%', height: '100%', pointerEvents: 'none' }}>
                        <div style={{ pointerEvents: 'auto', width: '100%', height: '100%' }}>
                            {heroOverlay}
                        </div>
                    </div>
                </div>
            )}

            <div className={styles.inner}>
                {/* Main scrolling text - LEFT SIDE */}
                <div ref={linesRef} className={styles.textBlock}>
                    {lines.map((line, i) => (
                        <div key={i} className={styles.line}>
                            {line}
                        </div>
                    ))}
                </div>

                {/* Side content - RIGHT SIDE (Multiple Items) */}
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

            {/* Decorative vertical line */}
            <div className={styles.verticalLine}></div>
        </section>
    )
}
