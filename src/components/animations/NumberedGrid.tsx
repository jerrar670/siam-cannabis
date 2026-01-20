'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import styles from './NumberedGrid.module.css'

interface GridItem {
    number: string
    title: string
    description: string
}

interface NumberedGridProps {
    items: GridItem[]
    darkMode?: boolean
}

interface ParticleStyle {
    left: string
    top: string
    animationDelay: string
    animationDuration: string
}

export function NumberedGrid({ items, darkMode = false }: NumberedGridProps) {
    const containerRef = useRef<HTMLDivElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const [particles, setParticles] = useState<ParticleStyle[]>([])

    // Generate particles on client-side only to avoid hydration mismatch
    useEffect(() => {
        const particleStyles = Array.from({ length: 20 }).map(() => ({
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
        }))
        setParticles(particleStyles)
    }, [])

    useEffect(() => {
        const container = containerRef.current
        const track = trackRef.current
        if (!container || !track) return

        const ctx = gsap.context(() => {
            const totalWidth = track.scrollWidth - window.innerWidth + 200

            gsap.to(track, {
                x: -totalWidth,
                ease: 'none',
                scrollTrigger: {
                    trigger: container,
                    pin: true,
                    scrub: 1,
                    start: 'top top',
                    end: () => `+=${totalWidth * 1.5}`,
                    invalidateOnRefresh: true,
                },
            })
        }, container)

        return () => ctx.revert()
    }, [items])

    return (
        <section ref={containerRef} className={`${styles.container} ${darkMode ? styles.dark : styles.light}`}>
            <div ref={trackRef} className={styles.track}>
                {items.map((item, i) => (
                    <div key={i} className={styles.item}>
                        <span className={styles.number}>{item.number}</span>
                        <h3 className={styles.title}>{item.title}</h3>
                        <p className={styles.description}>{item.description}</p>
                    </div>
                ))}
            </div>

            {/* Floating particles - rendered client-side only */}
            <div className={styles.particles}>
                {particles.map((style, i) => (
                    <span key={i} className={styles.particle} style={style} />
                ))}
            </div>
        </section>
    )
}
