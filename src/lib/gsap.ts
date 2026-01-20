'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getLenis } from './lenis'

// Register GSAP plugins
if (typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger)
}

// Sync ScrollTrigger with Lenis
export function syncGSAPWithLenis() {
    const lenis = getLenis()
    if (!lenis) return

    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0)
}

// Animation presets
export const animations = {
    fadeInUp: {
        initial: { opacity: 0, y: 60 },
        animate: { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
    },
    fadeIn: {
        initial: { opacity: 0 },
        animate: { opacity: 1, duration: 0.6, ease: 'power2.out' },
    },
    scaleIn: {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' },
    },
    slideInLeft: {
        initial: { opacity: 0, x: -100 },
        animate: { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' },
    },
    slideInRight: {
        initial: { opacity: 0, x: 100 },
        animate: { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' },
    },
}

// Create scroll-triggered animation
export function createScrollAnimation(
    element: HTMLElement | string,
    animation: keyof typeof animations,
    options?: { trigger?: string; start?: string; end?: string; scrub?: boolean | number }
) {
    const preset = animations[animation]

    gsap.set(element, preset.initial)

    return gsap.to(element, {
        ...preset.animate,
        scrollTrigger: {
            trigger: options?.trigger ?? element,
            start: options?.start ?? 'top 80%',
            end: options?.end ?? 'bottom 20%',
            scrub: options?.scrub ?? false,
            toggleActions: 'play none none reverse',
        },
    })
}

// Stagger animation for multiple elements
export function createStaggerAnimation(
    elements: HTMLElement[] | string,
    animation: keyof typeof animations,
    stagger: number = 0.1,
    options?: { trigger?: string; start?: string }
) {
    const preset = animations[animation]

    gsap.set(elements, preset.initial)

    return gsap.to(elements, {
        ...preset.animate,
        stagger,
        scrollTrigger: {
            trigger: options?.trigger ?? elements,
            start: options?.start ?? 'top 80%',
            toggleActions: 'play none none reverse',
        },
    })
}

// Parallax effect
export function createParallax(element: HTMLElement | string, speed: number = 0.5) {
    return gsap.to(element, {
        y: () => window.innerHeight * speed,
        ease: 'none',
        scrollTrigger: {
            trigger: element,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
        },
    })
}

// Text reveal animation (character by character)
export function createTextReveal(element: HTMLElement) {
    const text = element.textContent || ''
    element.innerHTML = ''

    const chars = text.split('').map((char) => {
        const span = document.createElement('span')
        span.textContent = char === ' ' ? '\u00A0' : char
        span.style.display = 'inline-block'
        span.style.opacity = '0'
        span.style.transform = 'translateY(100%)'
        element.appendChild(span)
        return span
    })

    return gsap.to(chars, {
        opacity: 1,
        y: 0,
        duration: 0.05,
        stagger: 0.02,
        ease: 'power2.out',
        scrollTrigger: {
            trigger: element,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
        },
    })
}

// Horizontal scroll section
export function createHorizontalScroll(container: HTMLElement, panels: HTMLElement[]) {
    const totalWidth = panels.reduce((acc, panel) => acc + panel.offsetWidth, 0)

    return gsap.to(panels, {
        x: () => -(totalWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
            trigger: container,
            pin: true,
            scrub: 1,
            start: 'top top',
            end: () => `+=${totalWidth}`,
            invalidateOnRefresh: true,
        },
    })
}

export { gsap, ScrollTrigger }
