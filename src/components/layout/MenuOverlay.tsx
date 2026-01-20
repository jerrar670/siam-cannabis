'use client'

import { useRef, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { gsap } from '@/lib/gsap'
import { useUIStore } from '@/stores/ui-store'
import styles from './MenuOverlay.module.css'
import { getLenis } from '@/lib/lenis'
import { MouseParallax } from '@/components/animations/MouseParallax'
import { HoverReveal } from '@/components/animations/HoverReveal'

export function MenuOverlay() {
    const containerRef = useRef<HTMLDivElement>(null)
    const tlRef = useRef<gsap.core.Timeline | null>(null)
    const { isMenuOpen, setMenuOpen } = useUIStore()
    const [activeImage, setActiveImage] = useState(0) // 0 = none, 1-3 = images

    // Initialize timeline once
    useEffect(() => {
        if (!containerRef.current) return

        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ paused: true })

            // Animation definition
            tl.to(containerRef.current, {
                clipPath: 'circle(150% at 95% 5%)', // Expand from top right
                opacity: 1,
                duration: 0.8,
                ease: 'power3.inOut'
            })
            // Removed stagger animations to prevent race conditions and missing content
            // Content will fade in with the container


            tlRef.current = tl
        }, containerRef)

        return () => ctx.revert()
    }, [])

    // Handle Open/Close
    useEffect(() => {
        if (!tlRef.current) return

        if (isMenuOpen) {
            tlRef.current.play()
            document.body.style.overflow = 'hidden'
            getLenis()?.stop()
        } else {
            tlRef.current.reverse()
            document.body.style.overflow = ''
            getLenis()?.start()
        }
    }, [isMenuOpen])

    return (
        <div className={`${styles.overlay} ${isMenuOpen ? styles.open : ''}`} ref={containerRef}>
            {/* Top Header Area inside Overlay */}
            <div className={styles.headerBar}>
                <div className={styles.heroLogo}>
                    <span className={styles.logoTop}>SIAM</span>
                    <span className={styles.logoBottom}>CANNABIS</span>
                </div>

                {/* Center Monogram */}
                <div className={styles.centerArea}>
                    <span className={styles.monogram}>SC</span>
                </div>

                {/* Right Group: Close Button only */}
                <div className={styles.rightHeader}>
                    <button className={styles.closeBtn} onClick={() => setMenuOpen(false)}>
                        <span className={styles.closeIcon}>✕</span>
                    </button>
                </div>
            </div>

            {/* Main Grid Layout */}
            <div className={styles.mainGrid}>

                {/* Left Image Grid */}
                <div className={styles.imageGrid}>
                    <div className={`${styles.gridItem} ${styles.item1}`}>
                        <MouseParallax factor={0.05} className={styles.parallaxWrapper}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src="https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&q=80&w=800"
                                    alt="Lobby"
                                    fill
                                    unoptimized
                                    className={`${styles.menuImage} ${activeImage === 1 ? styles.active : (activeImage !== 0 ? styles.inactive : '')}`}
                                />
                                <div className={styles.overlayText}>HOME</div>
                            </div>
                        </MouseParallax>
                    </div>
                    <div className={`${styles.gridItem} ${styles.item2}`}>
                        <MouseParallax factor={0.08} className={styles.parallaxWrapper}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=800"
                                    alt="Medical Research"
                                    fill
                                    unoptimized
                                    className={`${styles.menuImage} ${activeImage === 2 ? styles.active : (activeImage !== 0 ? styles.inactive : '')}`}
                                />
                                <div className={styles.overlayText}>ELIGIBILITY</div>
                            </div>
                        </MouseParallax>
                    </div>
                    <div className={`${styles.gridItem} ${styles.item3}`}>
                        <MouseParallax factor={0.06} className={styles.parallaxWrapper}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src="https://images.unsplash.com/photo-1556928045-16f7f50be0f3?auto=format&fit=crop&q=80&w=800"
                                    alt="Products"
                                    fill
                                    unoptimized
                                    className={`${styles.menuImage} ${activeImage === 3 ? styles.active : (activeImage !== 0 ? styles.inactive : '')}`}
                                />
                                <div className={styles.overlayText}>PRODUCTS</div>
                            </div>
                        </MouseParallax>
                    </div>
                    <div className={`${styles.gridItem} ${styles.item4}`}>
                        <MouseParallax factor={0.07} className={styles.parallaxWrapper}>
                            <div className={styles.imageWrapper}>
                                <Image
                                    src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                                    alt="Appointments"
                                    fill
                                    unoptimized
                                    className={`${styles.menuImage} ${activeImage === 4 ? styles.active : (activeImage !== 0 ? styles.inactive : '')}`}
                                />
                                <div className={styles.overlayText}>VISIT</div>
                            </div>
                        </MouseParallax>
                    </div>
                </div>

                {/* Right Navigation Area */}
                <div className={styles.navArea}>
                    <ul className={styles.bigMenu}>
                        <li
                            className={`${styles.bigMenuItem} ${styles.active} ${styles.navItem}`}
                            onMouseEnter={() => setActiveImage(1)}
                            onMouseLeave={() => setActiveImage(0)}
                        >
                            <Link href="/" onClick={() => setMenuOpen(false)}>
                                <HoverReveal className={styles.menuText}>HOME</HoverReveal>
                            </Link>
                            <svg className={styles.squigglyLine} viewBox="0 0 100 20" preserveAspectRatio="none">
                                <path d="M0,10 Q25,20 50,10 T100,10" fill="none" stroke="currentColor" strokeWidth="4" />
                            </svg>
                        </li>
                        <li
                            className={`${styles.bigMenuItem} ${styles.navItem}`}
                            onMouseEnter={() => setActiveImage(2)}
                            onMouseLeave={() => setActiveImage(0)}
                        >
                            <Link href="/eligibility" onClick={() => setMenuOpen(false)}>
                                <HoverReveal className={styles.menuText}>ELIGIBILITY</HoverReveal>
                            </Link>
                        </li>
                        <li
                            className={`${styles.bigMenuItem} ${styles.navItem}`}
                            onMouseEnter={() => setActiveImage(3)}
                            onMouseLeave={() => setActiveImage(0)}
                        >
                            <Link href="/products" onClick={() => setMenuOpen(false)}>
                                <HoverReveal className={styles.menuText}>PRODUCTS</HoverReveal>
                            </Link>
                        </li>
                        <li
                            className={`${styles.bigMenuItem} ${styles.navItem}`}
                            onMouseEnter={() => setActiveImage(4)}
                            onMouseLeave={() => setActiveImage(0)}
                        >
                            <Link href="/appointments" onClick={() => setMenuOpen(false)}>
                                <HoverReveal className={styles.menuText}>APPOINTMENTS</HoverReveal>
                            </Link>
                        </li>
                    </ul>

                    <div className={styles.subInfo}>
                        <div className={styles.laurel}>
                            <span>
                                <HoverReveal>(🌿)</HoverReveal>
                            </span>
                            <span className={styles.laurelText}>
                                <HoverReveal>LICENSED SINCE 2024</HoverReveal>
                            </span>
                        </div>
                    </div>

                    <div className={styles.footerLinks}>
                        <Link href="/business">
                            <HoverReveal>BUSINESS ENQUIRIES</HoverReveal>
                        </Link>
                        <div className={styles.socials}>
                            <Link href="#"><HoverReveal>FACEBOOK</HoverReveal></Link>
                            <Link href="#"><HoverReveal>LINE</HoverReveal></Link>
                            <Link href="#"><HoverReveal>INSTAGRAM</HoverReveal></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
