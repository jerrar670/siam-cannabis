'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import styles from './eligibility.module.css'

const requirements = [
    {
        icon: '👤',
        title: 'Age Requirement',
        content: 'You must be at least 20 years of age to purchase, handle, or consume cannabis products in Thailand.',
        highlight: true,
    },
    {
        icon: '📋',
        title: 'Valid Prescription',
        content: 'Medical cannabis requires a prescription from a licensed medical doctor or Thai traditional medicine practitioner.',
        highlight: false,
    },
    {
        icon: '🆔',
        title: 'Government ID',
        content: 'Valid government-issued identification is required for age verification at our facility.',
        highlight: false,
    },
    {
        icon: '🏥',
        title: 'In-Person Visit',
        content: 'All consultations and dispensations must occur in person at our licensed facility. Online sales are prohibited.',
        highlight: true,
    },
]

const prohibited = [
    'Recreational cannabis use (medical only)',
    'Online sales or purchases',
    'Consumption in temples, schools, or designated public spaces',
    'Sale to persons under 20 years of age',
    'Driving under the influence',
    'Advertising or promotion of cannabis products',
]

export default function EligibilityPage() {
    const contentRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.requirement-card', {
                y: 50,
                opacity: 0,
                duration: 0.7,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.requirements-grid',
                    start: 'top 80%',
                },
            })

            gsap.from('.prohibited-item', {
                x: -30,
                opacity: 0,
                duration: 0.5,
                stagger: 0.08,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: '.prohibited-list',
                    start: 'top 80%',
                },
            })
        }, contentRef.current!)

        return () => ctx.revert()
    }, [])

    return (
        <div ref={contentRef} className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className="container">
                    <span className={styles.label}>Legal Requirements</span>
                    <h1 className={styles.title}>
                        Patient
                        <br />
                        <span className="text-gradient">Eligibility</span>
                    </h1>
                    <p className={styles.subtitle}>
                        Understanding who can access medical cannabis in Thailand
                    </p>
                </div>
            </section>

            {/* Requirements */}
            <section className={`${styles.section} section`}>
                <div className="container">
                    <div className={`${styles.grid} requirements-grid`}>
                        {requirements.map((req, i) => (
                            <div
                                key={i}
                                className={`${styles.card} ${req.highlight ? styles.cardHighlight : ''} requirement-card`}
                            >
                                <span className={styles.cardIcon}>{req.icon}</span>
                                <h3 className={styles.cardTitle}>{req.title}</h3>
                                <p className={styles.cardContent}>{req.content}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Prohibited Activities */}
            <section className={`${styles.prohibited} section`}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>
                        <span className={styles.warningIcon}>🚫</span>
                        Prohibited Activities
                    </h2>
                    <p className={styles.sectionSubtitle}>
                        The following activities are strictly prohibited under Thai law
                    </p>
                    <ul className={`${styles.prohibitedList} prohibited-list`}>
                        {prohibited.map((item, i) => (
                            <li key={i} className={`${styles.prohibitedItem} prohibited-item`}>
                                <span className={styles.x}>✕</span>
                                {item}
                            </li>
                        ))}
                    </ul>
                    <div className={styles.warning}>
                        <span>⚠️</span>
                        <p>
                            <strong>Violations may result in criminal penalties</strong> including
                            fines and imprisonment under Thai law.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}
