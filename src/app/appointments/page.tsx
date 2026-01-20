'use client'

import { useState } from 'react'
import styles from './appointments.module.css'

export default function AppointmentsPage() {
    const [formData, setFormData] = useState({ name: '', phone: '', email: '', date: '', type: 'initial', notes: '' })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        alert('Appointment request submitted! We will contact you shortly to confirm.')
    }

    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className="container">
                    <span className={styles.label}>Schedule a Visit</span>
                    <h1 className={styles.title}>Book an <span className="text-gradient">Appointment</span></h1>
                    <p className={styles.subtitle}>Schedule a consultation with our medical team</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className={styles.notice}>
                        <span>📋</span>
                        <p><strong>In-Person Only:</strong> All consultations must be conducted at our licensed facility. Please bring valid government ID (age 20+).</p>
                    </div>

                    <div className={styles.formContainer}>
                        <h2>Request Appointment</h2>
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.formGroup}>
                                <label>Full Name</label>
                                <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                            </div>
                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label>Phone Number</label>
                                    <input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Email</label>
                                    <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
                                </div>
                            </div>
                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label>Preferred Date</label>
                                    <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} required />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Consultation Type</label>
                                    <select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
                                        <option value="initial">Initial Consultation</option>
                                        <option value="followup">Follow-up Visit</option>
                                        <option value="renewal">Prescription Renewal</option>
                                    </select>
                                </div>
                            </div>
                            <div className={styles.formGroup}>
                                <label>Additional Notes (Optional)</label>
                                <textarea value={formData.notes} onChange={(e) => setFormData({ ...formData, notes: e.target.value })} rows={3} />
                            </div>
                            <button type="submit" className="btn btn-primary">Request Appointment</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    )
}
