'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import styles from './PremiumLoader.module.css'

interface PremiumLoaderProps {
    onLoadingComplete: () => void
}

// Animation variants
const letterVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: (i: number) => ({
        y: 0,
        opacity: 1,
        transition: {
            delay: i * 0.15,
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1] as const, // Smooth expo out
        }
    })
}

const containerVariants = {
    hidden: { opacity: 0, scale: 0.9, filter: 'blur(10px)' },
    visible: {
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        transition: { duration: 0.6, ease: 'easeOut' as const }
    },
    exit: {
        y: '-100%',
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] as const }
    }
}

export function PremiumLoader({ onLoadingComplete }: PremiumLoaderProps) {
    const [progress, setProgress] = useState(0)
    const letters = ['S', 'I', 'A', 'M']

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                const remaining = 100 - prev
                const increment = Math.max(1, Math.random() * (remaining / 5))
                const next = prev + increment
                if (next >= 99) {
                    clearInterval(timer)
                    return 100
                }
                return next
            })
        }, 80)

        // Failsafe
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
            const timeout = setTimeout(() => {
                onLoadingComplete()
            }, 800)
            return () => clearTimeout(timeout)
        }
    }, [progress, onLoadingComplete])

    return (
        <motion.div
            className={styles.loaderContainer}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
        >
            {/* Staggered Letters */}
            <div className={styles.logoContainer}>
                {letters.map((letter, i) => (
                    <motion.span
                        key={i}
                        className={styles.letter}
                        custom={i}
                        variants={letterVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        {letter}
                    </motion.span>
                ))}
                {/* Accent Dot */}
                <motion.span
                    className={styles.accentDot}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.4, ease: 'backOut' }}
                />
            </div>

            {/* Bottom Right Progress */}
            <div className={styles.progressContainer}>
                <motion.div
                    className={styles.progressText}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    {Math.floor(progress).toString().padStart(2, '0')}
                    <span className={styles.progressPercent}>%</span>
                </motion.div>
                <motion.div
                    className={styles.loadingLabel}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    transition={{ delay: 0.6 }}
                >
                    Loading Experience...
                </motion.div>
            </div>

            {/* Bottom Progress Line */}
            <motion.div
                className={styles.progressBar}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: progress / 100 }}
                style={{ transformOrigin: 'left' }}
                transition={{ duration: 0.1, ease: 'linear' }}
            />
        </motion.div>
    )
}
