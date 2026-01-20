'use client'

import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface ParticlesProps {
    count?: number
}

// Helper to generate a soft "Star" sprite texture programmatically
// This ensures we have a nice asset without needing external files
function generateStarTexture() {
    if (typeof document === 'undefined') return null
    const canvas = document.createElement('canvas')
    canvas.width = 32
    canvas.height = 32
    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16)
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)')
    gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)')
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)')
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')

    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, 32, 32)

    const texture = new THREE.CanvasTexture(canvas)
    texture.premultiplyAlpha = true // Fix dark borders
    return texture
}

export function Particles({ count = 400 }: ParticlesProps) {
    const meshRef = useRef<THREE.Points>(null)
    const starTexture = useMemo(() => generateStarTexture(), [])

    // Track active ripples (water drop effects)
    // Structure: { x, y, startTime, strength }
    const ripples = useRef<{ x: number, y: number, time: number }[]>([])
    const lastRippleTime = useRef(0)

    // Generate random positions for particles
    const particles = useMemo(() => {
        const positions = new Float32Array(count * 3)
        const colors = new Float32Array(count * 3)
        const sizes = new Float32Array(count)

        const redPalette = [ /* Deep Red */ new THREE.Color('#8B0000'), /* Bright Red */ new THREE.Color('#FF0000'), /* White/Pink */ new THREE.Color('#FFE4E1')]

        for (let i = 0; i < count; i++) {
            // Spread particles in a nice wide field (Static Constellation)
            positions[i * 3] = (Math.random() - 0.5) * 30 // X
            positions[i * 3 + 1] = (Math.random() - 0.5) * 20 // Y
            positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2 // Z

            // Color Selection
            const color = redPalette[Math.floor(Math.random() * redPalette.length)]
            colors[i * 3] = color.r
            colors[i * 3 + 1] = color.g
            colors[i * 3 + 2] = color.b

            // Varied sizes for depth
            sizes[i] = Math.random() * 2 + 1
        }

        return { positions, colors, sizes }
    }, [count])

    // Store initial positions to calculate spring-back
    const initialPositions = useMemo(() => {
        return new Float32Array(particles.positions)
    }, [particles])

    // Animate particles
    useFrame((state) => {
        if (!meshRef.current) return

        const time = state.clock.getElapsedTime()
        const positions = meshRef.current.geometry.attributes.position.array as Float32Array
        // const currentSizes = meshRef.current.geometry.attributes.size.array as Float32Array

        // Mouse interaction setup
        const { pointer, viewport } = state
        const mouseX = (pointer.x * viewport.width) / 2
        const mouseY = (pointer.y * viewport.height) / 2

        // Settings
        const interactionRadius = 4.0
        const returnSpeed = 0.05 // Elasticity (Lower = slower spring back)
        const repulsionStrength = 0.5

        // Manage Ripples (Random "Rain Drops")
        // 1. Randomly spawn a ripple
        if (time - lastRippleTime.current > 2 + Math.random() * 3) {
            ripples.current.push({
                x: (Math.random() - 0.5) * 20,
                y: (Math.random() - 0.5) * 15,
                time: time
            })
            lastRippleTime.current = time
        }

        // 2. Cleanup old ripples
        ripples.current = ripples.current.filter(r => time - r.time < 4) // Lasts 4 seconds

        for (let i = 0; i < count; i++) {
            const i3 = i * 3

            // Goals
            const targetX = initialPositions[i3]
            const targetY = initialPositions[i3 + 1]
            const targetZ = initialPositions[i3 + 2]

            let currentX = positions[i3]
            let currentY = positions[i3 + 1]
            let currentZ = positions[i3 + 2]

            // --- 1. MOUSE INTERACTION (Elastic) ---
            const dx = mouseX - currentX
            const dy = mouseY - currentY
            const dist = Math.sqrt(dx * dx + dy * dy)

            let forceX = 0
            let forceY = 0

            if (dist < interactionRadius) {
                const force = (interactionRadius - dist) / interactionRadius
                const angle = Math.atan2(dy, dx)
                forceX = -Math.cos(angle) * force * repulsionStrength
                forceY = -Math.sin(angle) * force * repulsionStrength
            }

            // --- 2. RIPPLE EFFECT (Water Drop) ---
            let rippleZ = 0
            ripples.current.forEach(ripple => {
                const rx = ripple.x - currentX
                const ry = ripple.y - currentY
                const rDist = Math.sqrt(rx * rx + ry * ry)

                // Calculate wave
                const waveAge = time - ripple.time
                const waveRadius = waveAge * 3 // Speed of expansion
                const distFromWave = Math.abs(rDist - waveRadius)

                // If particle is near the wave front
                if (distFromWave < 1.5) {
                    // Sine wave displacement based on distance from wavefront
                    const displacement = Math.cos(distFromWave * 2) * Math.exp(-distFromWave)
                    rippleZ += displacement * 1.5 * (1 - waveAge / 4) // Fade out
                }
            })


            // --- 3. APPLY PHYSICS (Lerp to target + Forces) ---
            // Move towards (Target + Force)
            const destX = targetX + forceX
            const destY = targetY + forceY
            const destZ = targetZ + rippleZ // Z is mostly affected by ripples

            // Lerp current to dest for smooth "spring"
            positions[i3] += (destX - currentX) * returnSpeed
            positions[i3 + 1] += (destY - currentY) * returnSpeed
            positions[i3 + 2] += (destZ - currentZ) * returnSpeed

            // Subtle random float (always on)
            positions[i3 + 1] += Math.sin(time + i) * 0.002
        }

        meshRef.current.geometry.attributes.position.needsUpdate = true
        // meshRef.current.geometry.attributes.size.needsUpdate = true

        // Gentle rotation of entire field
        // meshRef.current.rotation.y = Math.sin(time * 0.05) * 0.05
    })

    return (
        <points ref={meshRef}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={particles.positions}
                    itemSize={3}
                    args={[particles.positions, 3]}
                />
                <bufferAttribute
                    attach="attributes-color"
                    count={count}
                    array={particles.colors}
                    itemSize={3}
                    args={[particles.colors, 3]}
                />
                <bufferAttribute
                    attach="attributes-size"
                    count={count}
                    array={particles.sizes}
                    itemSize={1}
                    args={[particles.sizes, 1]}
                />
            </bufferGeometry>
            {/* Using standard PointsMaterial but with our generated Star texture */}
            <pointsMaterial
                size={0.4} // Base size
                map={starTexture || undefined}
                vertexColors
                transparent
                alphaTest={0.01} // Helps with sorting
                opacity={0.9}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
                depthWrite={false}
            />
        </points>
    )
}
