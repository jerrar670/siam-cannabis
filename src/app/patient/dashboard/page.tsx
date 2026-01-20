'use client'

import Link from 'next/link'
import { useAuthStore } from '@/stores/auth-store'
import styles from './dashboard.module.css'

const prescriptions = [
    { id: 'RX-001', product: 'CBD Oil 500mg', status: 'Active', expires: '2026-02-15', remaining: '22/30 days' },
    { id: 'RX-002', product: 'Full Spectrum Tincture', status: 'Pending Renewal', expires: '2026-01-25', remaining: '5/30 days' },
]

export default function PatientDashboard() {
    const user = useAuthStore((state) => state.user)
    const logout = useAuthStore((state) => state.logout)

    return (
        <div className={styles.page}>
            <div className="container">
                <header className={styles.header}>
                    <div>
                        <h1>Welcome, {user?.name || 'Patient'}</h1>
                        <p>Manage your prescriptions and records</p>
                    </div>
                    <button onClick={logout} className={styles.logoutBtn}>Sign Out</button>
                </header>

                <div className={styles.grid}>
                    <section className={styles.mainSection}>
                        <h2>Active Prescriptions</h2>
                        <div className={styles.prescriptions}>
                            {prescriptions.map((rx) => (
                                <div key={rx.id} className={styles.rxCard}>
                                    <div className={styles.rxHeader}>
                                        <span className={styles.rxId}>{rx.id}</span>
                                        <span className={`${styles.status} ${rx.status === 'Active' ? styles.active : styles.pending}`}>
                                            {rx.status}
                                        </span>
                                    </div>
                                    <h3>{rx.product}</h3>
                                    <div className={styles.rxMeta}>
                                        <span>Expires: {rx.expires}</span>
                                        <span>Supply: {rx.remaining}</span>
                                    </div>
                                    <Link href={`/patient/prescription/${rx.id}`} className={styles.viewBtn}>View Details →</Link>
                                </div>
                            ))}
                        </div>
                    </section>

                    <aside className={styles.sidebar}>
                        <div className={styles.quickActions}>
                            <h3>Quick Actions</h3>
                            <Link href="/appointments" className={styles.actionBtn}>📅 Book Appointment</Link>
                            <Link href="/patient/orders" className={styles.actionBtn}>📋 Order History</Link>
                            <Link href="/contact" className={styles.actionBtn}>📞 Contact Clinic</Link>
                        </div>

                        <div className={styles.supplyCard}>
                            <h3>30-Day Supply Status</h3>
                            <div className={styles.supplyMeter}>
                                <div className={styles.supplyFill} style={{ width: '73%' }}></div>
                            </div>
                            <p>22 of 30 days remaining</p>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    )
}
