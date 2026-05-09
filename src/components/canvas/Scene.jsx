import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Float, Sparkles } from '@react-three/drei'
import { Bloom, EffectComposer, Noise } from '@react-three/postprocessing'
import Artifact from './Artifact.jsx'
import CameraController from './CameraController.jsx'

export default function Scene() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 h-full w-full bg-[#050505]">
      <Canvas
        className="pointer-events-auto h-full w-full touch-none"
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7], fov: 45, near: 0.1, far: 500 }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#050505']} />
        <fog attach="fog" args={['#050505', 25, 90]} />

        <CameraController />

        <ambientLight intensity={0.45} />
        <directionalLight
          position={[8, 12, 6]}
          intensity={1.6}
          castShadow
          shadow-mapSize={[2048, 2048]}
          shadow-camera-far={80}
          shadow-camera-left={-25}
          shadow-camera-right={25}
          shadow-camera-top={25}
          shadow-camera-bottom={-25}
          shadow-bias={-0.00025}
        />

        <Suspense fallback={null}>
          <Environment files="/hdri/environment.hdr" background blur={0.8} />
          <Sparkles
            count={400}
            scale={12}
            size={2}
            opacity={0.3}
            color="#ffffff"
          />
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <Artifact />
          </Float>
        </Suspense>

        <EffectComposer enableNormalPass={false}>
          <Bloom
            luminanceThreshold={0.5}
            mipmapBlur
            intensity={1.2}
          />
          <Noise opacity={0.015} />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
