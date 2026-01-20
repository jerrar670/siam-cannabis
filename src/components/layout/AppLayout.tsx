'use client'

import { useEffect, useState } from 'react'
import { useLenis } from '@/lib/lenis'
import { syncGSAPWithLenis } from '@/lib/gsap'
import { Header } from './Header'
import { AnimatePresence } from 'framer-motion'
import { PremiumLoader } from '../ui/PremiumLoader'
import { useUIStore } from '@/stores/ui-store'

import { MenuOverlay } from './MenuOverlay'
import { Scene } from '../three/Scene'

interface AppLayoutProps {
    children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
    const lenis = useLenis()
    const [isLoading, setIsLoading] = useState(true)
    const setAppLoaded = useUIStore((state) => state.setAppLoaded)

    useEffect(() => {
        // Sync GSAP with Lenis after initialization
        const timer = setTimeout(() => {
            syncGSAPWithLenis()
        }, 100)

        // Lock scroll while loading
        if (isLoading && lenis.current) {
            lenis.current.stop()
        } else if (!isLoading && lenis.current) {
            lenis.current.start()
        }

        return () => clearTimeout(timer)
    }, [isLoading, lenis])

    return (
        <>
            <AnimatePresence mode="wait">
                {isLoading && (
                    <PremiumLoader onLoadingComplete={() => {
                        setIsLoading(false)
                        // Allow a slight buffer for the curtain to fully clear before "Loaded" is true for animations
                        setTimeout(() => setAppLoaded(true), 500)
                    }} />
                )}
            </AnimatePresence>

            {/* 3D Background */}
            <Scene />

            {/* Lando-Style Menu Overlay */}
            <MenuOverlay />

            {/* Header - Hidden during load */}
            <div style={{ visibility: isLoading ? 'hidden' : 'visible' }}>
                <Header />
            </div>

            {/* Main Content - Hidden until loader exits to prevent flash */}
            <main style={{
                visibility: isLoading ? 'hidden' : 'visible',
                opacity: isLoading ? 0 : 1,
                transition: 'opacity 0.3s ease-out'
            }}>
                {children}
            </main>
        </>
    )
}
