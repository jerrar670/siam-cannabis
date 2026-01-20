'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './ColorWipeTransition.module.css'

gsap.registerPlugin(ScrollTrigger)

interface ColorWipeTransitionProps {
    text?: string
    subtext?: string
}

export default function ColorWipeTransition({
    text = 'PURE',
    subtext = 'WELLNESS'
}: ColorWipeTransitionProps) {
    const sectionRef = useRef<HTMLElement>(null)
    const wipeRef = useRef<HTMLDivElement>(null)
    const textRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!sectionRef.current || !wipeRef.current || !textRef.current) return

        const ctx = gsap.context(() => {
            // Initial state
            gsap.set(wipeRef.current, {
                scaleY: 0,
                transformOrigin: 'bottom center'
            })

            gsap.set(`.${styles.textLine}`, {
                y: 100,
                opacity: 0,
            })

            gsap.set(`.${styles.decorLine}`, {
                scaleX: 0,
            })

            // Create pinned animation timeline
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: '+=250%',
                    pin: true,
                    scrub: 1,
                    anticipatePin: 1,
                }
            })

            // Phase 1: White wipe reveals from bottom
            tl.to(wipeRef.current, {
                scaleY: 1,
                duration: 0.4,
                ease: 'power2.inOut',
            })

            // Phase 2: Decorative lines extend
            tl.to(`.${styles.decorLine}`, {
                scaleX: 1,
                duration: 0.2,
                stagger: 0.05,
                ease: 'power2.out',
            }, '-=0.1')

            // Phase 3: Text reveals with stagger
            tl.to(`.${styles.textLine}`, {
                y: 0,
                opacity: 1,
                duration: 0.25,
                stagger: 0.1,
                ease: 'power3.out',
            }, '-=0.15')

            // Phase 4: Text scales up slightly for emphasis
            tl.to(textRef.current, {
                scale: 1.05,
                duration: 0.15,
                ease: 'power2.out',
            })

            // Phase 5: Hold and scale back
            tl.to(textRef.current, {
                scale: 1,
                duration: 0.1,
            })

            // Hold at end
            tl.to({}, { duration: 0.2 })

        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section ref={sectionRef} className={styles.section}>
            {/* Red background (visible initially) */}
            <div className={styles.redBg} />

            {/* White wipe overlay (reveals on scroll) */}
            <div ref={wipeRef} className={styles.whiteBg} />

            {/* Content */}
            <div className={styles.content}>
                {/* Decorative lines */}
                <div className={`${styles.decorLine} ${styles.decorLineTop}`} />

                {/* Main text */}
                <div ref={textRef} className={styles.textContainer}>
                    <div className={styles.textLine}>
                        <span className={styles.mainText}>{text}</span>
                    </div>
                    <div className={styles.textLine}>
                        <span className={styles.subText}>{subtext}</span>
                    </div>
                </div>

                {/* Decorative lines */}
                <div className={`${styles.decorLine} ${styles.decorLineBottom}`} />

                {/* Small label */}
                <div className={styles.label}>
                    <span className={styles.textLine} style={{ display: 'inline-block' }}>
                        THE SIAM CANNABIS PROMISE
                    </span>
                </div>
            </div>
        </section>
    )
}
