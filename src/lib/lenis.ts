'use client'

import Lenis from 'lenis'
import { useEffect, useRef } from 'react'
import { useScrollStore } from '@/stores/scroll-store'

// Lenis singleton
let lenisInstance: Lenis | null = null

export function getLenis() {
    return lenisInstance
}

export function useLenis() {
    const lenisRef = useRef<Lenis | null>(null)
    const setScrollY = useScrollStore((state) => state.setScrollY)
    const setIsScrolling = useScrollStore((state) => state.setIsScrolling)

    useEffect(() => {
        // Create Lenis instance
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            touchMultiplier: 2,
        })

        lenisInstance = lenis
        lenisRef.current = lenis

        // Scroll event handler
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        lenis.on('scroll', (e: any) => {
            setScrollY(e.scroll)
            setIsScrolling(e.isScrolling)
        })

        // Animation frame loop
        function raf(time: number) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        return () => {
            lenis.destroy()
            lenisInstance = null
        }
    }, [setScrollY, setIsScrolling])

    return lenisRef
}

// Scroll to element
export function scrollTo(target: string | HTMLElement, options?: { offset?: number; duration?: number }) {
    const lenis = getLenis()
    if (lenis) {
        lenis.scrollTo(target, {
            offset: options?.offset ?? 0,
            duration: options?.duration ?? 1.2,
        })
    }
}
