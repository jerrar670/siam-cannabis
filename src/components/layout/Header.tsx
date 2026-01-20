'use client'

import Link from 'next/link'
import { useScrollStore } from '@/stores/scroll-store'
import { useUIStore } from '@/stores/ui-store'
import { HoverReveal } from '@/components/animations/HoverReveal'
import styles from './Header.module.css'
import { useEffect, useState } from 'react'

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/eligibility', label: 'Eligibility' },
    { href: '/products', label: 'Products' },
    { href: '/clinic', label: 'Clinic' },
    { href: '/contact', label: 'Contact' },
]

export function Header() {
    const scrollY = useScrollStore((state) => state.scrollY)
    const { isMenuOpen, toggleMenu, setMenuOpen } = useUIStore()
    const isScrolled = scrollY > 50
    const [isOverWhite, setIsOverWhite] = useState(true) // Start as true since Hero is light

    useEffect(() => {
        // Find all white sections and monitor when header overlaps them
        const observer = new IntersectionObserver(
            (entries) => {
                // Check if any white section is intersecting at the top of viewport
                let isWhiteVisible = false
                entries.forEach((entry) => {
                    const rect = entry.target.getBoundingClientRect()
                    // Check if section is at top of viewport (where header is)
                    if (rect.top <= 80 && rect.bottom > 80) {
                        isWhiteVisible = true
                    }
                })
                setIsOverWhite(isWhiteVisible)
            },
            {
                threshold: [0, 0.1, 0.5, 0.9, 1],
                rootMargin: '-80px 0px 0px 0px'
            }
        )

        // Observe sections with data-theme="light"
        const lightSections = document.querySelectorAll('[data-theme="light"]')
        lightSections.forEach(section => observer.observe(section))

        // Also use scroll listener for more accuracy
        const checkOnScroll = () => {
            const lightSections = document.querySelectorAll('[data-theme="light"]')
            let foundWhite = false
            lightSections.forEach((section) => {
                const rect = section.getBoundingClientRect()
                if (rect.top <= 80 && rect.bottom > 80) {
                    foundWhite = true
                }
            })
            setIsOverWhite(foundWhite)
        }

        window.addEventListener('scroll', checkOnScroll, { passive: true })
        checkOnScroll() // Initial check

        return () => {
            observer.disconnect()
            window.removeEventListener('scroll', checkOnScroll)
        }
    }, [])

    return (
        <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''} ${isOverWhite ? styles.darkMode : ''}`}>
            <div className={styles.container}>
                {/* Left: Stacked Serif Logo */}
                <Link href="/" className={styles.logo}>
                    <div className={styles.logoStack}>
                        <HoverReveal className={styles.logoTextTop}>SIAM</HoverReveal>
                        <HoverReveal className={styles.logoTextBottom}>CANNABIS</HoverReveal>
                    </div>
                </Link>

                {/* Center: SC Monogram */}
                <div className={styles.centerArea}>
                    <div className={styles.monogram}>
                        <HoverReveal>SC</HoverReveal>
                    </div>
                </div>

                {/* Right: Menu Button */}
                <div className={styles.rightArea}>
                    <button
                        className={styles.desktopMenuBtn}
                        onClick={toggleMenu}
                        aria-label="Open Menu"
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={styles.menuIconSvg}>
                            <path d="M5 9H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                            <path d="M5 15H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.open : ''}`}>
                <nav className={styles.mobileNav}>
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={styles.mobileNavLink}
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className={styles.mobileAuth}>
                        <Link href="/patient/login" className="btn btn-primary">
                            Patient Portal
                        </Link>
                    </div>
                </nav>
            </div>
        </header>
    )
}
