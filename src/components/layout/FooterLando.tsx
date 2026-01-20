'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './FooterLando.module.css';

export function FooterLando() {
    const containerRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"]
    });

    // Parallax & Reveal Animations based on scroll position relative to the footer reveal
    // Since the footer is fixed and revealed by the page scrolling up, 
    // we track the global scroll or use a specific trigger. 
    // Ideally, we want the animation to play as the "curtain" (main content) rises.

    // Simple entry animation that triggers when the footer is actually visible would be best handled 
    // by checking if we are near the bottom of the page.
    // However, for a fixed footer, standard viewport triggers are tricky. 
    // Let's use standard variants with "whileInView" which might trigger early due to fixed position, 
    // SO we'll use a specific "bottom of page" check or just simple CSS-like Motion.

    // Actually, for a fixed footer reveal, a nice touch is a slight zoom/parallax.

    return (
        <footer className={styles.footer} ref={containerRef}>
            {/* Background Grid/Pattern could go here */}

            <div className={styles.mainContent}>
                {/* Left Column - Navigation */}
                <div className={`${styles.sideColumn} ${styles.leftAlign}`}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        viewport={{ once: false }} // Re-animate if user scrolls up and down? Maybe not for fixed.
                    >
                        <span className={styles.columnLabel}>PAGES</span>
                        <nav className={`${styles.navLinks} ${styles.alignRight}`}>
                            {['HOME', 'CLINIC', 'PRODUCTS', 'LEARN'].map((item, i) => (
                                <Link key={item} href={item === 'HOME' ? '/' : `/${item.toLowerCase()}`} className={styles.navLink}>
                                    <motion.span
                                        whileHover={{ x: 10, color: '#ff0000' }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                        style={{ display: 'inline-block' }}
                                    >
                                        {item}
                                    </motion.span>
                                </Link>
                            ))}
                        </nav>
                        {/* <Link href="/store" className={styles.storeLink}>STORE ↗</Link> - REMOVED per user request */}
                    </motion.div>
                </div>

                {/* Center Column - Hero Image & Text */}
                <div className={styles.centerColumn}>
                    {/* Background Red Marquee (Behind Image) */}
                    {/* Background Red Marquee (Behind Image) */}
                    <div className={styles.heroMarqueeContainer}>
                        <div className={styles.heroMarqueeTrack}>
                            {[...Array(4)].map((_, i) => (
                                <span key={i} className={styles.heroMarqueeText}>
                                    ALWAYS SETTING THE STANDARD&nbsp;•&nbsp;
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Central Image - Domino */}
                    <div className={styles.centralImageContainer}>
                        <motion.div
                            className="relative w-full h-full flex justify-center items-end"
                            initial={{ y: "15%", opacity: 0 }}
                            whileInView={{ y: 0, opacity: 1 }}
                            transition={{
                                type: "spring",
                                stiffness: 35,
                                damping: 15,
                                duration: 1.2
                            }}
                        >
                            <motion.div
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    display: 'flex',
                                    justifyContent: 'center',
                                    alignItems: 'flex-end',
                                    paddingBottom: '0' // Flush to bottom
                                }}
                            >
                                <Image
                                    src="/images/domino-footer.webp"
                                    alt="Character"
                                    width={750}
                                    height={950}
                                    className={styles.centralImage}
                                    style={{
                                        objectFit: 'contain',
                                        maxHeight: '80vh',
                                        width: 'auto',
                                        filter: 'drop-shadow(0 25px 50px rgba(0,0,0,0.5))',
                                    }}
                                    priority
                                />
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* CTA Button Wrapper (Centered) */}
                    <div className={styles.ctaWrapper}>
                        <motion.button
                            className={styles.mainCta}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                        >
                            BOOK CONSULTATION
                            <span className={styles.arrowIcon}>
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M9 6L15 12L9 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </span>
                        </motion.button>
                    </div>
                </div>

                {/* Right Column - Socials */}
                <div className={`${styles.sideColumn} ${styles.rightAlign}`}>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className={styles.columnLabel}>FOLLOW ON</span>
                        <nav className={`${styles.navLinks} ${styles.alignLeft}`}>
                            {['FACEBOOK', 'LINE OA', 'INSTAGRAM', 'TIKTOK'].map((item) => (
                                <a key={item} href="#" className={styles.navLink}>
                                    <motion.span
                                        whileHover={{ x: -10, color: '#ff0000' }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                        style={{ display: 'inline-block' }}
                                    >
                                        {item}
                                    </motion.span>
                                </a>
                            ))}
                        </nav>
                    </motion.div>
                </div>
            </div>

            {/* Logo Marquee */}
            <div className={styles.logoMarquee}>
                <div className={styles.track}>
                    {/* Repeated items for infinite scroll */}
                    {[...Array(2)].map((_, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '4rem' }}>
                            <span>MEDICAL GRADE</span>
                            <span className={styles.tickerSeparator}>•</span>
                            <span>LICENSED CLINIC</span>
                            <span className={styles.tickerSeparator}>•</span>
                            <span>PREMIUM CARE</span>
                            <span className={styles.tickerSeparator}>•</span>
                            <span>SAFE ACCESS</span>
                            <span className={styles.tickerSeparator}>•</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Bar - Curved Tab Style */}
            <div className={styles.bottomBarContainer}>
                {/* Left Corner Curve */}
                <div className={styles.cornerCurveLeft}></div>

                <div className={styles.bottomBar}>
                    <span className={styles.copyright}>© 2026 Siam Cannabis. All rights reserved</span>
                    <div className={styles.legalLinks}>
                        <Link href="/privacy">PRIVACY POLICY</Link>
                        <Link href="/terms">TERMS</Link>
                    </div>
                </div>

                {/* Right Corner Curve */}
                <div className={styles.cornerCurveRight}></div>
            </div>
        </footer >
    );
}
