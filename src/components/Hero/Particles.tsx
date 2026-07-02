import { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const GOLD_COUNT = 150
const BLUE_COUNT = 70

interface ParticleData {
  x: number
  y: number
  z: number
  speed: number
  phase: number
  baseScale: number
}

function makeParticles(count: number): ParticleData[] {
  return Array.from({ length: count }, () => ({
    x: (Math.random() - 0.5) * 16,
    y: (Math.random() - 0.5) * 10,
    z: (Math.random() - 0.5) * 8 - 1,
    speed: 0.18 + Math.random() * 0.28,
    phase: Math.random() * Math.PI * 2,
    baseScale: 0.016 + Math.random() * 0.022,
  }))
}

function ParticleField({
  count,
  color,
  particles,
}: {
  count: number
  color: string
  particles: ParticleData[]
}) {
  const meshRef = useRef<THREE.InstancedMesh>(null)
  const dummy = useMemo(() => new THREE.Object3D(), [])

  useEffect(() => {
    if (!meshRef.current) return
    const c = new THREE.Color(color)
    for (let i = 0; i < count; i++) {
      dummy.position.set(particles[i].x, particles[i].y, particles[i].z)
      dummy.scale.setScalar(particles[i].baseScale)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
      meshRef.current.setColorAt(i, c)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true
  }, [count, color, particles, dummy])

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.elapsedTime
    for (let i = 0; i < count; i++) {
      const p = particles[i]
      dummy.position.set(p.x, p.y + Math.sin(t * p.speed + p.phase) * 0.38, p.z)
      const pulse = p.baseScale * (0.82 + Math.sin(t * p.speed * 1.4 + p.phase) * 0.18)
      dummy.scale.setScalar(pulse)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 4, 4]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={3.5}
        roughness={1}
        metalness={0}
      />
    </instancedMesh>
  )
}

export function Particles() {
  const goldParticles = useMemo(() => makeParticles(GOLD_COUNT), [])
  const blueParticles = useMemo(() => makeParticles(BLUE_COUNT), [])

  return (
    <>
      <ParticleField count={GOLD_COUNT} color="#C9A96E" particles={goldParticles} />
      <ParticleField count={BLUE_COUNT} color="#4A8FC9" particles={blueParticles} />
    </>
  )
}
