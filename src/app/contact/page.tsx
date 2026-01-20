'use client'

import styles from './contact.module.css'

export default function ContactPage() {
    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className="container">
                    <span className={styles.label}>Get in Touch</span>
                    <h1 className={styles.title}>Contact <span className="text-gradient">Us</span></h1>
                    <p className={styles.subtitle}>Visit our clinic or reach out for inquiries</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className={styles.grid}>
                        <div className={styles.info}>
                            <h2>Visit Our Clinic</h2>
                            <div className={styles.infoItem}>
                                <span>📍</span>
                                <div>
                                    <strong>Address</strong>
                                    <p>123 Medical District<br />Sukhumvit, Bangkok 10110<br />Thailand</p>
                                </div>
                            </div>
                            <div className={styles.infoItem}>
                                <span>🕐</span>
                                <div>
                                    <strong>Hours</strong>
                                    <p>Mon - Fri: 9:00 - 18:00<br />Sat: 9:00 - 15:00<br />Sun: Closed</p>
                                </div>
                            </div>
                            <div className={styles.infoItem}>
                                <span>📞</span>
                                <div>
                                    <strong>Phone</strong>
                                    <p>+66 2 XXX XXXX</p>
                                </div>
                            </div>
                            <div className={styles.infoItem}>
                                <span>📧</span>
                                <div>
                                    <strong>Email</strong>
                                    <p>info@siamcannabis.th</p>
                                </div>
                            </div>

                            <div className={styles.warning}>
                                <span>⚠️</span>
                                <p><strong>No Online Sales:</strong> All purchases must be made in person with valid prescription.</p>
                            </div>
                        </div>

                        <div className={styles.map}>
                            <div className={styles.mapPlaceholder}>
                                <span>🗺️</span>
                                <p>Interactive Map</p>
                                <small>Bangkok, Thailand</small>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
