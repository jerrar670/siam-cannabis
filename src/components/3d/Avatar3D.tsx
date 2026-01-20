'use client'

import { useRef, Suspense } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { useGLTF, OrbitControls, Environment } from '@react-three/drei'
import * as THREE from 'three'
import styles from './Avatar3D.module.css'

function RoninModel({ scale = 5 }: { scale?: number }) {
    const groupRef = useRef<THREE.Group>(null)
    const { scene } = useGLTF('/models/ronin.glb')
    const { pointer, viewport } = useThree()

    useFrame((state) => {
        if (groupRef.current) {
            // Smooth mouse look
            const targetX = (pointer.x * viewport.width) / 10
            const targetY = (pointer.y * viewport.height) / 10

            // Lerp rotation for smooth head/body turning
            groupRef.current.rotation.y = THREE.MathUtils.lerp(
                groupRef.current.rotation.y,
                targetX * 0.2, // Subtle mouse look only
                0.1
            )

            // Look down slightly based on mouse
            groupRef.current.rotation.x = THREE.MathUtils.lerp(
                groupRef.current.rotation.x,
                -targetY * 0.1,
                0.1
            )

            // Subtle breathing/idle movement
            groupRef.current.position.y = -7.5 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05
        }
    })

    return (
        <group ref={groupRef} scale={scale} position={[0, -7.5, 0]}>
            <primitive object={scene} />
        </group>
    )
}

interface Avatar3DProps {
    className?: string
}

export function Avatar3D({ className }: Avatar3DProps) {
    return (
        <div className={`${styles.container} ${className || ''}`}>
            <Canvas
                camera={{
                    position: [0, 0.8, 8.5], // Pulled back significantly to see full upper body
                    fov: 25 // Telephoto look
                }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
                style={{ background: 'transparent' }}
            >
                <Suspense fallback={null}>
                    {/* Lighting - Soft and natural */}
                    <ambientLight intensity={0.9} />
                    <directionalLight
                        position={[3, 5, 5]}
                        intensity={1.2}
                        castShadow
                    />
                    <directionalLight
                        position={[-3, 3, -3]}
                        intensity={0.5}
                        color="#ffeedd"
                    />
                    {/* Rim light from behind */}
                    <directionalLight
                        position={[0, 3, -4]}
                        intensity={1.0}
                        color="#ffffff"
                    />
                    {/* Face fill light */}
                    <pointLight
                        position={[0, 2, 4]}
                        intensity={0.8}
                        color="#fff5ee"
                    />

                    {/* Model - Positioned to show abs to face */}
                    <RoninModel scale={4.5} />

                    {/* Environment for subtle reflections */}
                    <Environment preset="city" />

                    {/* Disable controls */}
                    <OrbitControls
                        enablePan={false}
                        enableZoom={false}
                        enableRotate={false}
                    />
                </Suspense>
            </Canvas>
        </div>
    )
}

// Preload the model
useGLTF.preload('/models/ronin.glb')
