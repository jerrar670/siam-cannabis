'use client'

import styles from './clinic.module.css'

const practitioners = [
    { name: 'Dr. สมหญิง รักษา', role: 'Medical Director', license: 'MD-12345', specialty: 'General Medicine & Pain Management' },
    { name: 'อ. สมศักดิ์ แพทย์แผนไทย', role: 'TTM Practitioner', license: 'TTM-67890', specialty: 'Thai Traditional Medicine' },
    { name: 'Dr. วิชัย ใจดี', role: 'Consulting Physician', license: 'MD-54321', specialty: 'Neurology & Chronic Conditions' },
]

const certifications = [
    { icon: '🏥', title: 'MOPH Licensed', desc: 'Ministry of Public Health registered facility' },
    { icon: '✅', title: 'GACP/GAP Compliant', desc: 'Good Agricultural and Collection Practices' },
    { icon: '🔒', title: 'Seed-to-Sale', desc: 'Complete product tracking and traceability' },
]

export default function ClinicPage() {
    return (
        <div className={styles.page}>
            <section className={styles.hero}>
                <div className="container">
                    <span className={styles.label}>Our Facility</span>
                    <h1 className={styles.title}>The <span className="text-gradient">Clinic</span></h1>
                    <p className={styles.subtitle}>MOPH-licensed medical cannabis facility in Bangkok</p>
                </div>
            </section>

            <section className="section">
                <div className="container">
                    <div className={styles.certGrid}>
                        {certifications.map((cert, i) => (
                            <div key={i} className={styles.certCard}>
                                <span className={styles.certIcon}>{cert.icon}</span>
                                <h3>{cert.title}</h3>
                                <p>{cert.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`${styles.practitioners} section`}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Our <span className="text-gradient">Practitioners</span></h2>
                    <div className={styles.practGrid}>
                        {practitioners.map((p, i) => (
                            <div key={i} className={styles.practCard}>
                                <div className={styles.avatar}>👨‍⚕️</div>
                                <h3>{p.name}</h3>
                                <span className={styles.role}>{p.role}</span>
                                <p className={styles.specialty}>{p.specialty}</p>
                                <span className={styles.license}>License: {p.license}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className={`${styles.hours} section`}>
                <div className="container">
                    <h2 className={styles.sectionTitle}>Operating <span className="text-gradient">Hours</span></h2>
                    <div className={styles.hoursGrid}>
                        <div className={styles.hoursCard}>
                            <h3>Consultation Hours</h3>
                            <p><strong>Monday - Friday:</strong> 9:00 - 18:00</p>
                            <p><strong>Saturday:</strong> 9:00 - 15:00</p>
                            <p><strong>Sunday:</strong> Closed</p>
                        </div>
                        <div className={styles.hoursCard}>
                            <h3>Dispensary Hours</h3>
                            <p><strong>Monday - Friday:</strong> 10:00 - 17:00</p>
                            <p><strong>Saturday:</strong> 10:00 - 14:00</p>
                            <p><strong>Sunday:</strong> Closed</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
