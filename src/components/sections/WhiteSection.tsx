'use client'

import styles from './WhiteSection.module.css'

interface WhiteSectionProps {
    title?: string
    subtitle?: string
    description?: string
}

export function WhiteSection({
    title = 'PREMIUM CARE',
    subtitle = 'Your Wellness Journey',
    description = 'Experience medical cannabis treatment under the guidance of licensed practitioners in a modern, professional environment.'
}: WhiteSectionProps) {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                {/* Main Content */}
                <div className={styles.content}>
                    <span className={styles.label}>SIAM CANNABIS CLINIC</span>
                    <h2 className={styles.title}>{title}</h2>
                    <p className={styles.subtitle}>{subtitle}</p>
                    <p className={styles.description}>{description}</p>
                </div>

                {/* Feature Cards */}
                <div className={styles.features}>
                    <div className={styles.featureCard}>
                        <div className={styles.featureIcon}>🏥</div>
                        <h3 className={styles.featureTitle}>Licensed Clinic</h3>
                        <p className={styles.featureText}>MOPH certified facility</p>
                    </div>
                    <div className={styles.featureCard}>
                        <div className={styles.featureIcon}>👨‍⚕️</div>
                        <h3 className={styles.featureTitle}>Expert Team</h3>
                        <p className={styles.featureText}>Qualified practitioners</p>
                    </div>
                    <div className={styles.featureCard}>
                        <div className={styles.featureIcon}>🌿</div>
                        <h3 className={styles.featureTitle}>Quality Products</h3>
                        <p className={styles.featureText}>Lab-tested cannabis</p>
                    </div>
                </div>

                {/* Decorative element */}
                <div className={styles.decorLine} />
            </div>
        </section>
    )
}
