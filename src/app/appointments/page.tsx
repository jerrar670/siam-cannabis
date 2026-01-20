'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import styles from './appointments.module.css'

export default function AppointmentsPage() {
    const [formData, setFormData] = useState({ name: '', phone: '', email: '', date: '', type: 'initial', notes: '' })

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        alert('Appointment request submitted! We will contact you shortly to confirm.')
    }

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
                    Schedule a Visit
                </motion.span>
                <motion.h1
                    className={styles.heroTitle}
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                >
                    BOOK AN<br />
                    <span className={styles.outline}>APPOINTMENT</span>
                </motion.h1>
            </section>

            {/* Form Section */}
            <section className={styles.section}>
                <div className={styles.grid}>
                    {/* Left - Info */}
                    <motion.div
                        className={styles.info}
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className={styles.infoTitle}>What to Expect</h2>

                        <div className={styles.infoBlock}>
                            <span className={styles.infoNumber}>01</span>
                            <div>
                                <h3>Initial Consultation</h3>
                                <p>Meet with our medical team to discuss your health needs and treatment options.</p>
                            </div>
                        </div>

                        <div className={styles.infoBlock}>
                            <span className={styles.infoNumber}>02</span>
                            <div>
                                <h3>Medical Assessment</h3>
                                <p>Comprehensive evaluation to determine if cannabis therapy is right for you.</p>
                            </div>
                        </div>

                        <div className={styles.infoBlock}>
                            <span className={styles.infoNumber}>03</span>
                            <div>
                                <h3>Treatment Plan</h3>
                                <p>Personalized prescription and guidance for your cannabis treatment journey.</p>
                            </div>
                        </div>

                        <div className={styles.notice}>
                            <span>📋</span>
                            <p><strong>In-Person Only:</strong> Bring valid government ID (age 20+).</p>
                        </div>
                    </motion.div>

                    {/* Right - Form */}
                    <motion.div
                        className={styles.formContainer}
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <h2 className={styles.formTitle}>Request Appointment</h2>
                        <form onSubmit={handleSubmit} className={styles.form}>
                            <div className={styles.formGroup}>
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    placeholder="Enter your full name"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    required
                                />
                            </div>
                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label>Phone</label>
                                    <input
                                        type="tel"
                                        placeholder="+66 XXX XXX XXXX"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        placeholder="your@email.com"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <div className={styles.formRow}>
                                <div className={styles.formGroup}>
                                    <label>Preferred Date</label>
                                    <input
                                        type="date"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className={styles.formGroup}>
                                    <label>Type</label>
                                    <select
                                        value={formData.type}
                                        onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                    >
                                        <option value="initial">Initial Consultation</option>
                                        <option value="followup">Follow-up Visit</option>
                                        <option value="renewal">Prescription Renewal</option>
                                    </select>
                                </div>
                            </div>
                            <div className={styles.formGroup}>
                                <label>Notes <span className={styles.optional}>(Optional)</span></label>
                                <textarea
                                    placeholder="Any specific concerns..."
                                    value={formData.notes}
                                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                                    rows={3}
                                />
                            </div>
                            <button type="submit" className={styles.submitBtn}>
                                Request Appointment
                                <span>→</span>
                            </button>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    )
}
