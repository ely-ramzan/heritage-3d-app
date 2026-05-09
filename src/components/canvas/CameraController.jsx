import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../../store/useStore.js'

const darkFog = new THREE.Color('#050505')
const goldFog = new THREE.Color('#d4af37')

const targetPosition = new THREE.Vector3()
const targetLookAt = new THREE.Vector3(0, 0, 0)
const goalLookAt = new THREE.Vector3()

const CAM = {
  p0: new THREE.Vector3(0, 0, 7),
  p1: new THREE.Vector3(0, -1, 11),
  p2: new THREE.Vector3(2, 1, 15),
  p3: new THREE.Vector3(0, 3, 22),
}

const FOG = {
  darkNear: 25,
  darkFar: 90,
  goldNear: 72,
  goldFar: 240,
}

function setCameraTargetFromProgress(progress, out) {
  const p = THREE.MathUtils.clamp(progress, 0, 1)
  if (p <= 0.3) {
    const t = p / 0.3
    out.x = THREE.MathUtils.lerp(CAM.p0.x, CAM.p1.x, t)
    out.y = THREE.MathUtils.lerp(CAM.p0.y, CAM.p1.y, t)
    out.z = THREE.MathUtils.lerp(CAM.p0.z, CAM.p1.z, t)
  } else if (p <= 0.6) {
    const t = (p - 0.3) / 0.3
    out.x = THREE.MathUtils.lerp(CAM.p1.x, CAM.p2.x, t)
    out.y = THREE.MathUtils.lerp(CAM.p1.y, CAM.p2.y, t)
    out.z = THREE.MathUtils.lerp(CAM.p1.z, CAM.p2.z, t)
  } else {
    const t = (p - 0.6) / 0.4
    out.x = THREE.MathUtils.lerp(CAM.p2.x, CAM.p3.x, t)
    out.y = THREE.MathUtils.lerp(CAM.p2.y, CAM.p3.y, t)
    out.z = THREE.MathUtils.lerp(CAM.p2.z, CAM.p3.z, t)
  }
  return out
}

export default function CameraController() {
  const { camera, scene } = useThree()

  useFrame((state, delta) => {
    const progress = useStore.getState().scrollProgress

    setCameraTargetFromProgress(progress, targetPosition)

    const parallaxX = state.pointer.x * 2
    const parallaxY = state.pointer.y * 1.5
    targetPosition.x += parallaxX
    targetPosition.y += parallaxY

    const lerpFactor = Math.min(1, delta * 2.5)
    camera.position.lerp(targetPosition, lerpFactor)

    goalLookAt.set(state.pointer.x * 0.5, state.pointer.y * 0.5, 0)
    targetLookAt.lerp(goalLookAt, lerpFactor)
    camera.lookAt(targetLookAt)

    const fog = scene.fog
    if (!fog || !fog.isFog) return

    const lightingProgress =
      progress <= 0.5
        ? 0
        : progress >= 0.8
          ? 1
          : THREE.MathUtils.mapLinear(progress, 0.5, 0.8, 0, 1)

    fog.color.lerpColors(darkFog, goldFog, lightingProgress)
    fog.near = THREE.MathUtils.lerp(
      FOG.darkNear,
      FOG.goldNear,
      lightingProgress,
    )
    fog.far = THREE.MathUtils.lerp(
      FOG.darkFar,
      FOG.goldFar,
      lightingProgress,
    )
  })

  return null
}
