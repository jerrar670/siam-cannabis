'use client'

import { useRef, useEffect } from 'react'
import { gsap } from '@/lib/gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

interface HeroTransitionWrapperProps {
    hero: React.ReactNode
    nextSection: React.ReactNode
}

export function HeroTransitionWrapper({ hero, nextSection }: HeroTransitionWrapperProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const heroWrapperRef = useRef<HTMLDivElement>(null)
    const nextWrapperRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const container = containerRef.current
        const heroEl = heroWrapperRef.current
        const nextEl = nextWrapperRef.current

        if (!container || !heroEl || !nextEl) return

        const ctx = gsap.context(() => {

            // CRITICAL: We pin the container for a longer duration
            // This creates the "time" for the transition to happen
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: container,
                    start: 'top top',
                    end: '+=150%', // 1.5x viewport height for the transition
                    pin: true,
                    scrub: 1,
                }
            })

            // At start (scroll 0):
            // Hero is visible (z-index 2)
            // Next Section is behind it (z-index 1) or hidden

            // Animation:
            // Hero Fades/Scales OUT
            // Revealing Next Section underneath

            tl.to(heroEl, {
                scale: 0.8,
                opacity: 0,
                filter: 'blur(10px)',
                duration: 1,
                ease: 'power1.inOut'
            })

            // Optional: Next section could scale IN slightly
            tl.from(nextEl, {
                scale: 1.1,
                filter: 'blur(5px)',
                duration: 1,
                ease: 'power1.inOut'
            }, "<") // Sync start

        }, container)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={containerRef} style={{ height: '100vh', width: '100%', position: 'relative', overflow: 'hidden' }}>

            {/* NEXT SECTION (Bottom Layer - Z 1) */}
            <div
                ref={nextWrapperRef}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: 1,
                }}
            >
                {nextSection}
            </div>

            {/* HERO SECTION (Top Layer - Z 2) */}
            <div
                ref={heroWrapperRef}
                style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    zIndex: 2,
                }}
            >
                {hero}
            </div>

        </div>
    )
}
