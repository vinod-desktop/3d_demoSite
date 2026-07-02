import { MutableRefObject, Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { HeroScene } from './HeroScene'

interface Props {
  mouse: MutableRefObject<[number, number]>
}

export function HeroCanvas({ mouse }: Props) {
  return (
    <Canvas
      className="absolute inset-0 w-full h-full"
      camera={{ position: [0, 0.5, 6.5], fov: 48 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: false }}
    >
      <color attach="background" args={['#06060A']} />
      <Suspense fallback={null}>
        <HeroScene mouse={mouse} />
      </Suspense>
    </Canvas>
  )
}
