'use client'

import Link from 'next/link'
import { useAuthStore } from '@/stores/auth-store'
import styles from './dashboard.module.css'

const stats = [
    { label: 'Active Patients', value: '127', icon: '👥', change: '+12%' },
    { label: 'Prescriptions', value: '89', icon: '📋', change: '+8%' },
    { label: 'Products in Stock', value: '24', icon: '📦', change: '-2' },
    { label: 'Pending Refills', value: '15', icon: '⏳', change: '+3' },
]

const alerts = [
    { type: 'warning', message: 'Low stock alert: CBD Oil 500mg (5 units remaining)' },
    { type: 'info', message: '3 prescriptions pending review' },
]

export default function AdminDashboard() {
    const user = useAuthStore((state) => state.user)
    const logout = useAuthStore((state) => state.logout)

    return (
        <div className={styles.page}>
            <div className="container">
                <header className={styles.header}>
                    <div>
                        <h1>Admin Dashboard</h1>
                        <p>Welcome, {user?.name || 'Staff'}</p>
                    </div>
                    <button onClick={logout} className={styles.logoutBtn}>Sign Out</button>
                </header>

                <div className={styles.statsGrid}>
                    {stats.map((stat, i) => (
                        <div key={i} className={styles.statCard}>
                            <span className={styles.statIcon}>{stat.icon}</span>
                            <div>
                                <span className={styles.statValue}>{stat.value}</span>
                                <span className={styles.statLabel}>{stat.label}</span>
                            </div>
                            <span className={styles.statChange}>{stat.change}</span>
                        </div>
                    ))}
                </div>

                {alerts.length > 0 && (
                    <div className={styles.alerts}>
                        {alerts.map((alert, i) => (
                            <div key={i} className={`${styles.alert} ${styles[alert.type]}`}>
                                <span>{alert.type === 'warning' ? '⚠️' : 'ℹ️'}</span>
                                {alert.message}
                            </div>
                        ))}
                    </div>
                )}

                <div className={styles.actions}>
                    <h2>Quick Actions</h2>
                    <div className={styles.actionsGrid}>
                        <Link href="/admin/inventory" className={styles.actionCard}>
                            <span>📦</span>
                            <h3>Inventory</h3>
                            <p>Manage product stock</p>
                        </Link>
                        <Link href="/admin/patients" className={styles.actionCard}>
                            <span>👥</span>
                            <h3>Patients</h3>
                            <p>View patient records</p>
                        </Link>
                        <Link href="/admin/prescriptions" className={styles.actionCard}>
                            <span>📋</span>
                            <h3>Prescriptions</h3>
                            <p>Manage prescriptions</p>
                        </Link>
                        <Link href="/admin/logs" className={styles.actionCard}>
                            <span>📊</span>
                            <h3>Compliance Logs</h3>
                            <p>Audit trail & reports</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
