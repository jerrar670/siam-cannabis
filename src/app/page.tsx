'use client'


import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from '@/lib/gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
// TextReveal removed as it is unused
import { ScrollText } from '@/components/animations/ScrollText'
import { ScrollTextRed } from '@/components/animations/ScrollTextRed'
import { ZoomReveal } from '@/components/animations/ZoomReveal'
import { HoverReveal } from '@/components/animations/HoverReveal'
import { HorizontalScroll } from '@/components/animations/HorizontalScroll'



import StackedCards from '../components/animations/StackedCards'
import { ZoomRevealWhite } from '../components/animations/ZoomRevealWhite'
import { Avatar3D } from '../components/3d/Avatar3D'
import { FooterLando } from '../components/layout/FooterLando'
import { BoldScrollingText } from '../components/animations/BoldScrollingText'
import { useUIStore } from '@/stores/ui-store'
import styles from './page.module.css'

const gridItems = [
  { number: '01', title: 'Licensed Facility', description: 'MOPH-licensed medical cannabis clinic operating under strict regulatory compliance.' },
  { number: '02', title: 'Expert Practitioners', description: 'Board-certified physicians and Thai traditional medicine specialists.' },
  { number: '03', title: 'Premium Products', description: 'GACP/GAP certified cannabis products with full seed-to-sale traceability.' },
  { number: '04', title: 'Patient Privacy', description: 'Strict confidentiality protocols protecting your medical records.' },
  { number: '05', title: 'Digital Care', description: 'Advanced prescription management and 30-day supply monitoring.' },
  { number: '06', title: 'Research-Driven', description: 'Contributing to medical cannabis research and therapeutic innovation.' },
  { number: '07', title: 'Legal Compliance', description: 'Full regulatory compliance with Ministry of Public Health guidelines.' },
]

const stats = [
  { value: '500+', label: 'Patients Served' },
  { value: '100%', label: 'Compliance Rate' },
  { value: '3+', label: 'Licensed Practitioners' },
  { value: '24/7', label: 'Support Available' },
]

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)

  const nextSectionRef = useRef<HTMLDivElement>(null)
  const isAppLoaded = useUIStore((state) => state.isAppLoaded)

  useEffect(() => {
    // Force scroll to top on refresh
    if (typeof window !== 'undefined') {
      window.history.scrollRestoration = 'manual'
      window.scrollTo(0, 0)
    }

    if (!isAppLoaded) return // Wait for loader

    const ctx = gsap.context(() => {

      // Hero Title Animation (Split Lines)

      // Hero Title Animation (Split Lines)
      gsap.from('.hero-line-1', {
        x: -200,
        opacity: 0,
        duration: 1.5,
        delay: 0.3,
        ease: 'power3.out',
      })

      gsap.from('.hero-line-2', {
        x: 200,
        opacity: 0,
        duration: 1.5,
        delay: 0.5,
        ease: 'power3.out',
      })

      // Subtitle & CTA
      gsap.from('.hero-content-fade', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 1,
        stagger: 0.2,
        ease: 'power3.out',
      })

      /* ... (removing old stat animation here if it conflicts, but keep for now inside the context) ... */

      // Stats counter animation
      /* Stats Animation Removed */
    })

    return () => ctx.revert()
  }, [isAppLoaded])

  return (
    <div className={styles.page}>
      {/* OPAQUE CONTENT WRAPPER - SLIDES OVER THE FOOTER */}
      <div style={{ position: 'relative', zIndex: 10, backgroundColor: 'var(--background)', marginBottom: '100vh', boxShadow: '0 50px 100px #000' }}>

        {/* Hero Section */}
        <ScrollText
          lines={['WHY', 'MEDICAL', 'CANNABIS?']}
          sideItems={[
            {
              subtitle: "Safe & Legal Access",
              description: "Licensed by the Ministry of Public Health. We provide legal, safe, and quality-controlled medical cannabis."
            },
            {
              subtitle: "Expert Care",
              description: "Consult with certified medical professionals who specialize in cannabinoid therapy."
            },
            {
              subtitle: "Personalized Treatment",
              description: "Tailored treatment plans designed to address your specific medical conditions and wellness goals."
            }
          ]}
          heroOverlay={
            <section className={styles.hero} data-theme="light">
              <div className={styles.heroContent}>
                <div className={styles.heroTitle}>
                  <span className={`${styles.heroLine} ${styles.heroLineOutline} hero-line-1`}>
                    <HoverReveal>MEDICAL</HoverReveal>
                  </span>
                  <span className={`${styles.heroLine} ${styles.heroLineSolid} hero-line-2`}>
                    <HoverReveal>CANNABIS</HoverReveal>
                  </span>
                </div>

                <div className="hero-content-fade">
                  <p className={styles.heroSubtitle}>
                    Thailand&apos;s premier licensed medical cannabis clinic. Safe, legal access to
                    therapeutic cannabis under qualified medical practitioners.
                  </p>
                </div>
              </div>

              {/* 3D Avatar */}
              <div className={styles.heroAvatar}>
                <Avatar3D />
              </div>

              {/* Bottom Left - Premium Circular Badge */}
              <div className={styles.heroCornerLeft}>
                <div className={styles.circularBadge}>
                  <svg viewBox="0 0 100 100" className={styles.rotatingText}>
                    <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                    <text>
                      <textPath href="#circlePath" fill="white" fontSize="12" fontWeight="600" letterSpacing="0.1em">
                        • LICENSED MEDICAL CLINIC • EST 2024
                      </textPath>
                    </text>
                  </svg>
                  <div className={styles.centerIcon}>
                    <span>🌿</span>
                  </div>
                </div>
              </div>

              {/* Bottom Right - Glass Status Card */}
              <div className={styles.heroCornerRight}>
                <div className={styles.glassCard}>
                  <div className={styles.statusHeader}>
                    <span className={styles.statusDot}></span>
                    <span className={styles.statusLabel}>LIVE STATUS</span>
                  </div>
                  <div className={styles.statusValue}>OPEN NOW</div>
                  <div className={styles.statusSub}>Wait time: &lt; 15m</div>
                </div>
              </div>
            </section>
          }
        />

        {/* Stats Section Removed */}\n

        {/* Zoom Text Reveal - zooms into text then page turns RED. Content is empty to transition to next section. */}
        <ZoomReveal
          text="DISCOVER"
          topText="PREPARE TO"
          bottomText="THE FUTURE"
        >
          {/* Intentionally empty to let the Red background persist for the next section */}
        </ZoomReveal>

        {/* NEW: Bold Big Text Scrolling Effect 1 */}
        <BoldScrollingText
          phrase1="FUTURE OF"
          phrase2="MEDICINE"
          theme="red"
          textColor="#000000" // Solid Black
          outlineColor="#ffffff" // White Outline
        />

        {/* NEW: Zoom Transition to White - Like DISCOVER but with STANDARD */}
        <ZoomRevealWhite
          text="STANDARD"
          topText="GLOBAL"
          bottomText="EXCELLENCE"
        />

        {/* Photo Gallery on White Background - Restored */}
        <StackedCards
          title="WHAT'S UP"
          subtitle="ON SOCIALS"
          items={gridItems}
        />

        {/* NEW: Lando Norris Style Horizontal Scroll */}
        <HorizontalScroll />

        {/* Another Scroll Text Section */}
        <ScrollTextRed
          lines={['SAFE.', 'LEGAL.', 'EFFECTIVE.']}
          sideItems={[
            {
              subtitle: "YOUR HEALTH FIRST",
              description: "Every step of your journey is guided by qualified practitioners committed to your wellbeing."
            },
            {
              subtitle: "STRICT COMPLIANCE",
              description: "Fully licensed by the Ministry of Public Health with complete legal protection for patients."
            },
            {
              subtitle: "QUALITY GUARANTEED",
              description: "Medical-grade products tested for purity, potency, and safety standards."
            }
          ]}
        />

        {/* END OF MAIN CONTENT - WRAPPER CLOSES HERE */}
      </div>

      {/* FIXED REVEAL FOOTER - Sit OUTSIDE the wrapper so it is revealed underneath */}
      <FooterLando />
    </div >
  )
}
