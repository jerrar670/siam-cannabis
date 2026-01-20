import Link from 'next/link'
import styles from './Footer.module.css'

export function Footer() {
    return (
        <footer className={styles.footer}>
            {/* Compliance Notice */}
            <div className={styles.compliance}>
                <div className="container">
                    <span>⚕️</span>
                    <p>
                        This website is operated by a licensed medical cannabis facility under the
                        regulations of the Ministry of Public Health, Thailand. All products require a
                        valid prescription and must be dispensed in person.
                    </p>
                </div>
            </div>

            {/* Main Footer */}
            <div className={styles.main}>
                <div className="container">
                    <div className={styles.grid}>
                        {/* Brand */}
                        <div className={styles.brand}>
                            <div className={styles.logo}>
                                <span>🌿</span>
                                <div>
                                    <span className={styles.logoName}>Siam Cannabis</span>
                                    <span className={styles.logoTag}>Medical Clinic</span>
                                </div>
                            </div>
                            <p>Thailand&apos;s premier licensed medical cannabis clinic.</p>
                        </div>

                        {/* Services */}
                        <div className={styles.links}>
                            <h4>Services</h4>
                            <Link href="/eligibility">Patient Eligibility</Link>
                            <Link href="/products">Medical Products</Link>
                            <Link href="/appointments">Consultations</Link>
                            <Link href="/clinic">Our Clinic</Link>
                        </div>

                        {/* Legal */}
                        <div className={styles.links}>
                            <h4>Legal</h4>
                            <Link href="/terms">Terms of Use</Link>
                            <Link href="/privacy">Privacy Policy</Link>
                            <Link href="/disclaimers">Medical Disclaimers</Link>
                        </div>

                        {/* Contact */}
                        <div className={styles.links}>
                            <h4>Contact</h4>
                            <p>123 Medical District<br />Bangkok 10110</p>
                            <p>+66 2 XXX XXXX</p>
                            <p>info@siamcannabis.th</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className={styles.bottom}>
                <div className="container">
                    <p>© 2026 Siam Cannabis Medical Clinic. MOPH License: MC-XXXX-XXXX</p>
                    <p className={styles.warning}>
                        Cannabis products are for medical use only. Age 20+ required.
                    </p>
                </div>
            </div>
        </footer>
    )
}
