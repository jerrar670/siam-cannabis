'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import styles from './eligibility.module.css'

const requirements = [
    {
        number: '01',
        title: 'Age Requirement',
        content: 'You must be at least 20 years of age to purchase, handle, or consume cannabis products in Thailand.',
    },
    {
        number: '02',
        title: 'Valid Prescription',
        content: 'Medical cannabis requires a prescription from a licensed medical doctor or Thai traditional medicine practitioner.',
    },
    {
        number: '03',
        title: 'Government ID',
        content: 'Valid government-issued identification is required for age verification at our facility.',
    },
    {
        number: '04',
        title: 'In-Person Visit',
        content: 'All consultations and dispensations must occur in person at our licensed facility.',
    },
]

const prohibited = [
    'Recreational cannabis use',
    'Online sales or purchases',
    'Consumption in temples, schools, or public spaces',
    'Sale to persons under 20',
    'Driving under the influence',
    'Advertising or promotion',
]

export default function EligibilityPage() {
    return (
        <div className={styles.page}>
            {/* Hero - Full Width, Minimal */}
            <section className={styles.hero}>
                <motion.span
                    className={styles.eyebrow}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Legal Requirements
                </motion.span>
                <motion.h1
                    className={styles.heroTitle}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                >
                    PATIENT<br />
                    <span className={styles.outline}>ELIGIBILITY</span>
                </motion.h1>
            </section>

            {/* Requirements - Row Based List */}
            <section className={styles.section}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>Requirements</h2>
                    <p className={styles.sectionSub}>Who can access medical cannabis in Thailand</p>
                </div>

                <div className={styles.listContainer}>
                    {requirements.map((item, i) => (
                        <motion.div
                            key={i}
                            className={styles.listRow}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                        >
                            <span className={styles.rowNumber}>{item.number}</span>
                            <div className={styles.rowContent}>
                                <h3 className={styles.rowTitle}>{item.title}</h3>
                                <p className={styles.rowDesc}>{item.content}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Prohibited - Full Width Red Accent */}
            <section className={styles.prohibitedSection}>
                <div className={styles.sectionHeader}>
                    <h2 className={styles.sectionTitle}>
                        <span className={styles.redDot} />
                        Prohibited
                    </h2>
                    <p className={styles.sectionSub}>Strictly forbidden under Thai law</p>
                </div>

                <div className={styles.prohibitedGrid}>
                    {prohibited.map((item, i) => (
                        <motion.div
                            key={i}
                            className={styles.prohibitedItem}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: i * 0.05 }}
                        >
                            <span className={styles.x}>✕</span>
                            {item}
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className={styles.warningBanner}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className={styles.warningIcon}>⚠</span>
                    <p>Violations may result in <strong>criminal penalties</strong> including fines and imprisonment.</p>
                </motion.div>
            </section>

            {/* CTA */}
            <section className={styles.cta}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className={styles.ctaTitle}>Ready to Begin?</h2>
                    <Link href="/appointments" className={styles.ctaBtn}>
                        Book Consultation
                        <span>→</span>
                    </Link>
                </motion.div>
            </section>
        </div>
    )
}
