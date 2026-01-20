'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import styles from './PremiumLoader.module.css'

interface PremiumLoaderProps {
    onLoadingComplete: () => void
}

export function PremiumLoader({ onLoadingComplete }: PremiumLoaderProps) {
    const [progress, setProgress] = useState(0)

    useEffect(() => {
        // Simulate loading progress
        const timer = setInterval(() => {
            setProgress((prev) => {
                // Determine increment: slower as it gets higher, but never 0
                const remaining = 100 - prev
                const increment = Math.max(1, Math.random() * (remaining / 5))

                const next = prev + increment
                if (next >= 99) { // Snap to 100 if close enough
                    clearInterval(timer)
                    return 100
                }
                return next
            })
        }, 80) // Faster updates for smoother visual

        // Failsafe: Force complete after 2.5 seconds maximum
        const failsafe = setTimeout(() => {
            setProgress(100)
            clearInterval(timer)
        }, 2500)

        return () => {
            clearInterval(timer)
            clearTimeout(failsafe)
        }
    }, [])

    useEffect(() => {
        if (progress === 100) {
            // Wait a moment before finishing
            const timeout = setTimeout(() => {
                onLoadingComplete()
            }, 800)
            return () => clearTimeout(timeout)
        }
    }, [progress, onLoadingComplete])

    return (
        <motion.div
            className={styles.loaderContainer}
            initial={{ opacity: 1 }}
            exit={{
                y: '-100%',
                transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } // Curtain reveal easing
            }}
        >
            {/* Centered Monogram */}
            <div className={styles.logoContainer}>
                <motion.div
                    className={styles.monogram}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    SC
                </motion.div>
            </div>

            {/* Bottom Right Progress */}
            <div className={styles.progressContainer}>
                <motion.div className={styles.progressText}>
                    {Math.floor(progress).toString().padStart(2, '0')}%
                </motion.div>
                <div className={styles.loadingLabel}>Initializing...</div>
            </div>

            {/* Bottom Progress Line */}
            <motion.div
                className={styles.progressBar}
                style={{ width: `${progress}%` }}
            />
        </motion.div>
    )
}
