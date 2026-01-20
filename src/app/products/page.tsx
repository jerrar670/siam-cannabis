'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { gsap } from '@/lib/gsap'
import styles from './products.module.css'

const products = [
    {
        icon: '💧',
        category: 'CBD Oils',
        description: 'Cannabis-derived CBD oils for therapeutic use',
        items: ['Full Spectrum CBD Oil', 'CBD Isolate Tincture', 'CBD:THC Balanced Oil'],
        prescription: true,
    },
    {
        icon: '🧪',
        category: 'Extracts',
        description: 'Concentrated cannabis extracts in various forms',
        items: ['RSO (Rick Simpson Oil)', 'CO2 Extracts', 'Ethanol Extracts'],
        prescription: true,
    },
    {
        icon: '🌿',
        category: 'Dried Flower',
        description: 'Medical-grade cannabis flower',
        items: ['Indica Strains', 'Sativa Strains', 'Hybrid Varieties'],
        prescription: true,
        restricted: true,
    },
    {
        icon: '🧴',
        category: 'Topicals',
        description: 'Cannabis-infused creams and balms',
        items: ['CBD Balm', 'Pain Relief Cream', 'Therapeutic Salve'],
        prescription: true,
    },
    {
        icon: '💊',
        category: 'Capsules',
        description: 'Pre-dosed cannabis capsules',
        items: ['CBD Capsules', 'THC:CBD Capsules', 'Full Spectrum Caps'],
        prescription: true,
    },
    {
        icon: '🍵',
        category: 'Traditional',
        description: 'Thai traditional medicine formulations',
        items: ['Ya Kaeng Cannabis', 'Herbal Blends', 'Traditional Tinctures'],
        prescription: true,
    },
]

export default function ProductsPage() {
    const gridRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.product-card', {
                y: 60,
                opacity: 0,
                duration: 0.7,
                stagger: 0.1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: 'top 80%',
                },
            })
        }, gridRef.current!)

        return () => ctx.revert()
    }, [])

    return (
        <div className={styles.page}>
            {/* Hero */}
            <section className={styles.hero}>
                <div className="container">
                    <span className={styles.label}>Medical Products</span>
                    <h1 className={styles.title}>
                        Product
                        <br />
                        <span className="text-gradient">Information</span>
                    </h1>
                    <p className={styles.subtitle}>
                        Medical cannabis products available at our licensed facility
                    </p>
                </div>
            </section>

            {/* Notice */}
            <section className={styles.notice}>
                <div className="container">
                    <div className={styles.noticeBox}>
                        <span>ℹ️</span>
                        <div>
                            <strong>Informational Only</strong>
                            <p>
                                This catalog is for informational purposes. All products require a valid
                                prescription. <strong>Online sales are not permitted.</strong>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="section">
                <div className="container">
                    <div ref={gridRef} className={styles.grid}>
                        {products.map((product, i) => (
                            <div
                                key={i}
                                className={`${styles.card} ${product.restricted ? styles.restricted : ''} product-card`}
                            >
                                <div className={styles.cardHeader}>
                                    <span className={styles.cardIcon}>{product.icon}</span>
                                    <h3 className={styles.cardTitle}>{product.category}</h3>
                                </div>
                                <p className={styles.cardDesc}>{product.description}</p>
                                <ul className={styles.cardItems}>
                                    {product.items.map((item, j) => (
                                        <li key={j}>{item}</li>
                                    ))}
                                </ul>
                                <div className={styles.cardBadge}>
                                    {product.restricted && <span className={styles.lockIcon}>🔒</span>}
                                    Prescription Required
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={styles.cta}>
                <div className="container">
                    <h2>Interested in Medical Cannabis?</h2>
                    <p>
                        Schedule a consultation with our medical team to discuss if cannabis
                        therapy may be right for you.
                    </p>
                    <Link href="/appointments" className="btn btn-primary">
                        Book Consultation
                    </Link>
                </div>
            </section>
        </div>
    )
}
