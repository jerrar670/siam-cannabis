'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import styles from './products.module.css'

const products = [
    {
        number: '01',
        category: 'CBD Oils',
        description: 'Cannabis-derived CBD oils for therapeutic use. Available in full spectrum, isolate, and balanced formulations.',
        items: ['Full Spectrum CBD Oil', 'CBD Isolate Tincture', 'CBD:THC Balanced Oil'],
    },
    {
        number: '02',
        category: 'Extracts',
        description: 'Concentrated cannabis extracts in various forms for targeted relief.',
        items: ['RSO (Rick Simpson Oil)', 'CO2 Extracts', 'Ethanol Extracts'],
    },
    {
        number: '03',
        category: 'Dried Flower',
        description: 'Medical-grade cannabis flower. Strictly regulated, prescription only.',
        items: ['Indica Strains', 'Sativa Strains', 'Hybrid Varieties'],
        restricted: true,
    },
    {
        number: '04',
        category: 'Topicals',
        description: 'Cannabis-infused creams and balms for external application.',
        items: ['CBD Balm', 'Pain Relief Cream', 'Therapeutic Salve'],
    },
    {
        number: '05',
        category: 'Capsules',
        description: 'Pre-dosed cannabis capsules for consistent, convenient dosing.',
        items: ['CBD Capsules', 'THC:CBD Capsules', 'Full Spectrum Caps'],
    },
    {
        number: '06',
        category: 'Traditional',
        description: 'Thai traditional medicine formulations incorporating cannabis.',
        items: ['Ya Kaeng Cannabis', 'Herbal Blends', 'Traditional Tinctures'],
    },
]

export default function ProductsPage() {
    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <motion.span
                    className={styles.eyebrow}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    Medical Products
                </motion.span>
                <motion.h1
                    className={styles.heroTitle}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                >
                    PRODUCT<br />
                    <span className={styles.outline}>CATALOG</span>
                </motion.h1>
            </section>

            {/* Notice */}
            <section className={styles.noticeSection}>
                <motion.div
                    className={styles.notice}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className={styles.noticeIcon}>ℹ</span>
                    <div>
                        <strong>Informational Only</strong>
                        <p>All products require a valid prescription. Online sales are not permitted under Thai law.</p>
                    </div>
                </motion.div>
            </section>

            {/* Products List */}
            <section className={styles.section}>
                <div className={styles.listContainer}>
                    {products.map((product, i) => (
                        <motion.div
                            key={i}
                            className={`${styles.productRow} ${product.restricted ? styles.restricted : ''}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.08 }}
                        >
                            <div className={styles.productLeft}>
                                <span className={styles.productNumber}>{product.number}</span>
                                <div className={styles.productMain}>
                                    <h3 className={styles.productTitle}>
                                        {product.category}
                                        {product.restricted && <span className={styles.lock}>🔒</span>}
                                    </h3>
                                    <p className={styles.productDesc}>{product.description}</p>
                                </div>
                            </div>
                            <div className={styles.productItems}>
                                {product.items.map((item, j) => (
                                    <span key={j} className={styles.itemTag}>{item}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* CTA */}
            <section className={styles.cta}>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className={styles.ctaTitle}>Interested in Treatment?</h2>
                    <p className={styles.ctaSub}>Schedule a consultation with our medical team</p>
                    <Link href="/appointments" className={styles.ctaBtn}>
                        Book Consultation
                        <span>→</span>
                    </Link>
                </motion.div>
            </section>
        </div>
    )
}
