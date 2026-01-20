'use client'

import { useEffect } from 'react'
import { useLenis } from '@/lib/lenis'
import { syncGSAPWithLenis } from '@/lib/gsap'
import { Header } from './Header'

import { MenuOverlay } from './MenuOverlay'
import { Scene } from '../three/Scene'

interface AppLayoutProps {
    children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
    const lenisRef = useLenis()

    useEffect(() => {
        // Sync GSAP with Lenis after initialization
        const timer = setTimeout(() => {
            syncGSAPWithLenis()
        }, 100)

        return () => clearTimeout(timer)
    }, [])

    return (
        <>
            {/* 3D Background */}
            <Scene />

            {/* Lando-Style Menu Overlay */}
            <MenuOverlay />

            {/* Header */}
            <Header />

            {/* Main Content */}
            <main>{children}</main>
        </>
    )
}
