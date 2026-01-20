'use client'

import { useRef, useEffect } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './StackedCards.module.css'

gsap.registerPlugin(ScrollTrigger)

interface CardItem {
    number: string
    title: string
    description: string
    image?: string
}

interface StackedCardsProps {
    title?: string
    subtitle?: string
    label?: string
    items: CardItem[]
    footerText?: string
}

// Final card positions for symmetric arc
// Center card highest (y=0), outer cards descend
const cardPositions = [
    { x: -420, y: 90, rotate: -15, zIndex: 1 },    // Far left
    { x: -280, y: 50, rotate: -10, zIndex: 2 },    // Mid left
    { x: -140, y: 18, rotate: -5, zIndex: 3 },     // Inner left
    { x: 0, y: 0, rotate: 0, zIndex: 4 },           // Center (HIGHEST)
    { x: 140, y: 18, rotate: 5, zIndex: 3 },       // Inner right
    { x: 280, y: 50, rotate: 10, zIndex: 2 },      // Mid right
    { x: 420, y: 90, rotate: 15, zIndex: 1 },      // Far right
]

// Gallery images
const galleryImages = [
    '/images/gallery/photo1.jpg',
    '/images/gallery/photo2.jpg',
    '/images/gallery/photo3.jpg',
    '/images/gallery/photo4.jpg',
    '/images/gallery/photo5.jpg',
    '/images/gallery/photo6.jpg',
    '/images/gallery/photo7.jpg',
]

export default function StackedCards({
    title = "WHAT'S UP",
    subtitle = 'ON SOCIALS',
    label = 'Follow Our Journey',
    items,
    footerText = 'Follow Siam Cannabis on social media'
}: StackedCardsProps) {
    const sectionRef = useRef<HTMLElement>(null)
    const cardsRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        if (!sectionRef.current || !cardsRef.current) return

        const cards = cardsRef.current.querySelectorAll(`.${styles.card}`)
        if (cards.length === 0) return

        const ctx = gsap.context(() => {
            // Set initial state - all cards hidden, stacked in center
            gsap.set(cards, {
                opacity: 0,
                scale: 0.6,
                y: 150,
                x: 0,
                rotation: 0,
            })

            // PINNED timeline - cards appear LEFT to RIGHT
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: '+=350%', // Much longer scroll for slower animation
                    pin: true,
                    scrub: 1.2, // Smoother scrub
                    anticipatePin: 1,
                }
            })

            // Animate header first
            tl.fromTo(`.${styles.header}`,
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.15 }
            )

            // Animate cards LEFT to RIGHT (0, 1, 2, 3, 4, 5, 6)
            for (let i = 0; i < cards.length; i++) {
                const card = cards[i]
                const pos = cardPositions[i]

                tl.to(card, {
                    opacity: 1,
                    scale: 1,
                    y: pos.y,
                    x: pos.x,
                    rotation: pos.rotate,
                    duration: 0.15,
                    ease: 'power2.out',
                }, 0.2 + i * 0.12) // Slower stagger
            }

            // Animate footer
            tl.fromTo(`.${styles.footer}`,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.1 }
                , '+=0.1')

            // Hold at end
            tl.to({}, { duration: 0.2 })

        }, sectionRef)

        return () => ctx.revert()
    }, [items.length])

    return (
        <section ref={sectionRef} className={styles.section} data-theme="light">
            {/* Header */}
            <div className={styles.header}>
                <span className={styles.label}>{label}</span>
                <h2 className={styles.heading}>
                    <span className={styles.headingTop}>{title}</span>
                    <span className={styles.headingBottom}>{subtitle}</span>
                </h2>
            </div>

            {/* Fanned Cards with Images */}
            <div ref={cardsRef} className={styles.cardsContainer}>
                {items.slice(0, 7).map((item, i) => {
                    const pos = cardPositions[i]
                    const imageSrc = item.image || galleryImages[i]

                    return (
                        <div
                            key={i}
                            className={styles.card}
                            style={{ zIndex: pos.zIndex }}
                        >
                            <Image
                                src={imageSrc}
                                alt={item.title || `Gallery image ${i + 1}`}
                                fill
                                className={styles.cardImage}
                                sizes="(max-width: 768px) 160px, 220px"
                            />
                            <div className={styles.cardOverlay} />
                        </div>
                    )
                })}
            </div>

            {/* Footer */}
            <div className={styles.footer}>
                <p className={styles.footerText}>{footerText}</p>
                <div className={styles.socialLinks}>
                    <a href="#" className={styles.socialLink}>Facebook</a>
                    <a href="#" className={styles.socialLink}>Instagram</a>
                    <a href="#" className={styles.socialLink}>Line</a>
                    <a href="#" className={styles.socialLink}>Twitter</a>
                </div>
            </div>
        </section>
    )
}
