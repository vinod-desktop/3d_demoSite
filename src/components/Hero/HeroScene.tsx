import { MutableRefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import { Environment } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing'
import { Particles } from './Particles'

function CameraRig({ mouse }: { mouse: MutableRefObject<[number, number]> }) {
  useFrame((state) => {
    state.camera.position.x +=
      (mouse.current[0] * 0.3 - state.camera.position.x) * 0.03
    state.camera.position.y +=
      (0.2 + mouse.current[1] * 0.2 - state.camera.position.y) * 0.03
    state.camera.lookAt(0, 0, 0)
  })
  return null
}

interface Props {
  mouse: MutableRefObject<[number, number]>
}

export function HeroScene({ mouse }: Props) {
  return (
    <>
      <ambientLight color="#08080F" intensity={0.8} />

      {/* Warm underlight bleeds into the particle field */}
      <pointLight color="#C9A96E" intensity={4} position={[0, -3, 2]} distance={12} decay={2} />

      {/* Cool rim adds blue depth to far particles */}
      <pointLight color="#1E4A8A" intensity={2} position={[-6, 3, -3]} distance={16} decay={2} />

      <Environment preset="studio" environmentIntensity={0.2} />

      <Particles />
      <CameraRig mouse={mouse} />

      <fog attach="fog" args={['#06060A', 12, 26]} />

      <EffectComposer>
        <Bloom
          luminanceThreshold={0.35}
          luminanceSmoothing={0.85}
          intensity={2.0}
          mipmapBlur
        />
        <Vignette offset={0.25} darkness={0.7} />
      </EffectComposer>
    </>
  )
}
