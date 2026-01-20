'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { gsap } from '@/lib/gsap'
import styles from './HeroLando.module.css'

export function HeroLando() {
    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Intro animations
            const tl = gsap.timeline()

            tl.from(`.${styles.heroLogo}`, { y: -50, opacity: 0, duration: 1, ease: 'power3.out' })
                .from(`.${styles.navItem}`, { y: 50, opacity: 0, stagger: 0.1, duration: 0.8 }, '-=0.5')
                .from(`.${styles.gridItem}`, { scale: 0.9, opacity: 0, stagger: 0.1, duration: 0.8 }, '-=0.8')
                .from(`.${styles.bigMenuItem}`, { x: 50, opacity: 0, stagger: 0.1, duration: 0.8 }, '-=0.6')
        }, containerRef)

        return () => ctx.revert()
    }, [])

    return (
        <section className={styles.heroSection} ref={containerRef}>
            {/* Top Header Area */}
            <div className={styles.headerBar}>
                <div className={styles.heroLogo}>
                    <span className={styles.logoTop}>SIAM</span>
                    <span className={styles.logoBottom}>CANNABIS</span>
                </div>

                <div className={styles.centerLogo}>
                    {/* Abstract 'SC' or similar central logo if needed, Lando uses 'LN' */}
                    <span className={styles.monogram}>SC</span>
                </div>

                <Link href="/appointments" className={styles.storeBtn}>
                    <span className={styles.bagIcon}>🛍️</span>
                    BOOK NOW
                </Link>
            </div>

            {/* Main Grid Layout */}
            <div className={styles.mainGrid}>

                {/* Left Image Grid */}
                <div className={styles.imageGrid}>
                    {/* Item 1 - Top Left (Helmet equivalent -> Cannabis Bud/Product) */}
                    <div className={`${styles.gridItem} ${styles.item1}`}>
                        <div className={styles.imagePlaceholder} style={{ background: '#1a1a1a' }}></div>
                        {/* <Image src="/path/to/img1.jpg" alt="Highlight" fill className={styles.img} /> */}
                    </div>

                    {/* Item 2 - Top Center/Right (Lando Portrait -> Doctor) */}
                    <div className={`${styles.gridItem} ${styles.item2}`}>
                        <div className={styles.imagePlaceholder} style={{ background: '#222' }}></div>
                    </div>

                    {/* Item 3 - Bottom Left (Car -> Clinic/Facility) */}
                    <div className={`${styles.gridItem} ${styles.item3}`}>
                        <div className={styles.imagePlaceholder} style={{ background: '#333' }}></div>
                    </div>
                </div>

                {/* Right Navigation Area */}
                <div className={styles.navArea}>
                    <ul className={styles.bigMenu}>
                        <li className={`${styles.bigMenuItem} ${styles.active}`}>
                            <span className={styles.menuText}>HOME</span>
                            <svg className={styles.squigglyLine} viewBox="0 0 100 20" preserveAspectRatio="none">
                                <path d="M0,10 Q25,20 50,10 T100,10" fill="none" stroke="currentColor" strokeWidth="2" />
                            </svg>
                        </li>
                        <li className={styles.bigMenuItem}>
                            <Link href="/eligibility" className={styles.menuText}>ELIGIBILITY</Link>
                        </li>
                        <li className={styles.bigMenuItem}>
                            <Link href="/products" className={styles.menuText}>PRODUCTS</Link>
                        </li>
                        <li className={styles.bigMenuItem}>
                            <Link href="/appointments" className={styles.menuText}>APPOINTMENTS</Link>
                        </li>
                    </ul>

                    <div className={styles.subInfo}>
                        <div className={styles.laurel}>
                            {/* Placeholder for the laurel wreath icon */}
                            <span>(🌿)</span>
                            <span className={styles.laurelText}>LICENSED SINCE 2024</span>
                        </div>
                    </div>

                    <div className={styles.footerLinks}>
                        <Link href="/business">BUSINESS ENQUIRIES</Link>
                        <div className={styles.socials}>
                            <Link href="#">FACEBOOK</Link>
                            <Link href="#">LINE</Link>
                            <Link href="#">INSTAGRAM</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
