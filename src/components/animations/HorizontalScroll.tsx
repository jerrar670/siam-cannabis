'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from '@/lib/gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger' // Import directly to be safe, though lib/gsap should handle it
import { HoverReveal } from './HoverReveal'
import styles from './HorizontalScroll.module.css'

interface GalleryItem {
    id: number
    src: string
    title: string
    category: string
}

const items: GalleryItem[] = [
    {
        id: 1,
        src: "https://images.unsplash.com/photo-1603909223429-69bb7101f420?q=80&w=2670&auto=format&fit=crop", // Placeholder: "Laboratory"
        title: "State of Art Lab",
        category: "Facility"
    },
    {
        id: 2,
        src: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?q=80&w=2576&auto=format&fit=crop", // Placeholder: "Nature/Plant"
        title: "Premium Cultivation",
        category: "Process"
    },
    {
        id: 3,
        src: "https://images.unsplash.com/photo-1581091215367-9b6c00b3035b?q=80&w=2670&auto=format&fit=crop", // Placeholder: "Science"
        title: "Clinical Research",
        category: "Innovation"
    },
    {
        id: 5,
        src: "https://images.unsplash.com/photo-1576086213369-97a306d36557?q=80&w=2680&auto=format&fit=crop", // Placeholder: "Medical"
        title: "Expert Care",
        category: "Team"
    },
    {
        id: 4,
        src: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2680&auto=format&fit=crop", // Placeholder: "Clean Aesthetic"
        title: "Patient First",
        category: "Philosophy"
    }
]

export function HorizontalScroll() {
    const sectionRef = useRef<HTMLElement>(null)
    const trackRef = useRef<HTMLDivElement>(null)
    const progressBarRef = useRef<HTMLDivElement>(null)
    // Refs for image containers to apply parallax
    const imgRefs = useRef<(HTMLImageElement | null)[]>([])

    useEffect(() => {
        const ctx = gsap.context(() => {
            if (!sectionRef.current || !trackRef.current) return

            const track = trackRef.current
            const trackWidth = track.scrollWidth
            const windowWidth = window.innerWidth
            const xMovement = -(trackWidth - windowWidth)

            // Main Horizontal Scroll
            const scrollTween = gsap.to(track, {
                x: xMovement,
                ease: "none",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    pin: true,
                    scrub: 1, // Smooth scrub
                    start: "top top",
                    end: "+=3000",
                    onUpdate: (self) => {
                        // Update Progress Bar
                        if (progressBarRef.current) {
                            gsap.set(progressBarRef.current, { scaleX: self.progress })
                        }
                    }
                }
            })

            // Internal Image Parallax (Opposite direction to scroll)
            imgRefs.current.forEach((img) => {
                if (!img) return
                gsap.to(img, {
                    x: '20%', // Move image inside container
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",
                        end: "+=3000",
                        scrub: 1,
                    }
                })
            })

        }, sectionRef)

        return () => ctx.revert()
    }, [])

    const addToRefs = (el: HTMLImageElement | null) => {
        if (el && !imgRefs.current.includes(el)) {
            imgRefs.current.push(el)
        }
    }

    return (
        <section ref={sectionRef} className={styles.section}>
            <div className={styles.stickyContainer}>
                {/* Background Text Overlay for texture */}
                <div className={styles.bgText}>SIAM CANNABIS</div>

                <div ref={trackRef} className={styles.track}>
                    {/* Intro Text Card */}
                    <div className={styles.introCard}>
                        <h2 className={styles.bigTitle}>
                            <HoverReveal>OUR</HoverReveal><br />
                            <span className="text-outline">
                                <HoverReveal>WORLD</HoverReveal>
                            </span>
                        </h2>
                        <p className={styles.introDesc}>
                            Explore the ecosystem of Siam Cannabis, where tradition meets cutting-edge science.
                        </p>
                    </div>

                    {items.map((item) => (
                        <div key={item.id} className={styles.card}>
                            <div className={styles.imageWrapper}>
                                <img
                                    ref={addToRefs}
                                    src={item.src}
                                    alt={item.title}
                                    className={styles.image}
                                />
                            </div>
                            <div className={styles.info}>
                                <div className={styles.category}>{item.category}</div>
                                <div className={styles.title}>{item.title}</div>
                            </div>
                        </div>
                    ))}

                    {/* Outro Text Card */}
                    <div className={styles.outroCard}>
                        <h2 className={styles.bigTitle}>
                            <HoverReveal>JOIN</HoverReveal><br />
                            <span className="text-gradient inline-block">
                                <HoverReveal>US</HoverReveal>
                            </span>
                        </h2>
                    </div>

                </div>

                {/* Progress Bar */}
                <div className={styles.progressBarContainer}>
                    <div ref={progressBarRef} className={styles.progressBar}></div>
                </div>
            </div>
        </section>
    )
}
