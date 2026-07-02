import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import { Edges } from '@react-three/drei'
import * as THREE from 'three'
import gsap from 'gsap'

export function CrystalModel() {
  const groupRef = useRef<THREE.Group>(null)
  const progress = useRef(0)
  const entryY = useRef(-3)

  useEffect(() => {
    const t1 = gsap.to(progress, { current: 1, duration: 1.8, ease: 'expo.out', delay: 0.15 })
    const t2 = gsap.to(entryY, { current: 0, duration: 2.0, ease: 'expo.out', delay: 0.15 })
    return () => { t1.kill(); t2.kill() }
  }, [])

  useFrame(({ clock }, delta) => {
    if (!groupRef.current) return
    const t = clock.elapsedTime
    groupRef.current.scale.setScalar(progress.current)
    groupRef.current.position.y = entryY.current + Math.sin(t * 0.55) * 0.09
    groupRef.current.rotation.y += delta * 0.14
  })

  return (
    <group ref={groupRef} position={[1.2, 0, 0]}>
      {/* Main body — dark metallic, faceted. Slightly lighter than pure black
          so spotlight highlights on faces are readable */}
      <mesh scale={[1.7, 0.8, 1.0]}>
        <icosahedronGeometry args={[1.1, 1]} />
        <meshStandardMaterial
          color="#141428"
          metalness={0.85}
          roughness={0.12}
          flatShading
        />
        {/* Edges luminance #D4B47A ≈ 0.48, just above bloom threshold */}
        <Edges scale={1.015} threshold={12} color="#D4B47A" />
      </mesh>

      {/* Inner emissive core — brightens the body from inside out */}
      <mesh scale={[1.0, 0.48, 0.6]}>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial
          color="#C9A96E"
          emissive="#C9A96E"
          emissiveIntensity={1.2}
          metalness={0.3}
          roughness={0.6}
          transparent
          opacity={0.18}
          flatShading
        />
      </mesh>

      {/* Primary orbital ring — gold */}
      <mesh rotation={[Math.PI / 2 + 0.4, 0.25, 0.1]}>
        <torusGeometry args={[2.1, 0.007, 2, 100]} />
        <meshStandardMaterial
          color="#C9A96E"
          emissive="#C9A96E"
          emissiveIntensity={4}
          roughness={0.05}
          metalness={0.9}
        />
      </mesh>

      {/* Secondary orbital ring — steel blue */}
      <mesh rotation={[Math.PI / 2 - 0.5, 0.6, Math.PI / 5]}>
        <torusGeometry args={[1.75, 0.005, 2, 100]} />
        <meshStandardMaterial
          color="#4A8FC9"
          emissive="#4A8FC9"
          emissiveIntensity={3.5}
          roughness={0.05}
          metalness={0.9}
        />
      </mesh>

      {/* Ground pool — stage light feel */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.6, 0]}>
        <circleGeometry args={[2.2, 64]} />
        <meshBasicMaterial color="#C9A96E" transparent opacity={0.07} />
      </mesh>
    </group>
  )
}
