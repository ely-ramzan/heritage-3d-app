import { useMemo } from 'react'
import { Center, useGLTF } from '@react-three/drei'

useGLTF.preload('/models/artifact.glb')

export default function Artifact() {
  const { scene } = useGLTF('/models/artifact.glb')
  const model = useMemo(() => {
    const clone = scene.clone(true)
    clone.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true
        child.receiveShadow = true
      }
    })
    return clone
  }, [scene])

  return (
    <Center>
      <primitive object={model} scale={1} rotation={[0, 0, 0]} />
    </Center>
  )
}
