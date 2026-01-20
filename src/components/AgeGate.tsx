'use client'

import { useAuthStore } from '@/stores/auth-store'
import { useUIStore } from '@/stores/ui-store'
import styles from './AgeGate.module.css'

export function AgeGate() {
    const { isAgeVerified, verifyAge } = useAuthStore()
    const { isAgeModalOpen, setAgeModalOpen } = useUIStore()

    const handleConfirm = () => {
        verifyAge()
        setAgeModalOpen(false)
    }

    const handleDecline = () => {
        window.location.href = 'https://www.google.com'
    }

    if (isAgeVerified || !isAgeModalOpen) return null

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.content}>
                    <div className={styles.icon}>🌿</div>
                    <h2 className={styles.title}>Age Verification</h2>
                    <p className={styles.subtitle}>
                        This website contains information about medical cannabis products
                    </p>

                    <div className={styles.info}>
                        <p>
                            Under Thai law, you must be <strong>at least 20 years of age</strong> to
                            access information about cannabis products and services.
                        </p>
                    </div>

                    <div className={styles.warning}>
                        <span>⚠️</span>
                        <p>
                            Cannabis products are for <strong>medical use only</strong> with a valid
                            prescription. Online sales are not permitted.
                        </p>
                    </div>

                    <p className={styles.question}>Are you 20 years of age or older?</p>

                    <div className={styles.buttons}>
                        <button className={styles.confirmBtn} onClick={handleConfirm}>
                            Yes, I am 20+
                        </button>
                        <button className={styles.declineBtn} onClick={handleDecline}>
                            No, I am under 20
                        </button>
                    </div>

                    <p className={styles.terms}>
                        By clicking &quot;Yes&quot;, you agree to our Terms of Use and Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    )
}
