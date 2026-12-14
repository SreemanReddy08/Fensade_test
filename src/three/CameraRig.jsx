/**
 * CameraRig: moves the camera every frame.
 *
 *  target pose  = rig.{px,py,pz} / rig.{tx,ty,tz}  ← set by the GSAP scroll timeline
 *  + mouse parallax (desktop only, scaled down when the camera is close/inside)
 *  + a very slow idle drift so the hero never looks frozen
 *
 *  The camera never snaps to the target: maath's `damp3` eases it there
 *  (CAMERA_DAMPING seconds), which removes jumps from fast scrolling,
 *  scroll-to-section jumps and window resizes.
 */
import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { easing } from 'maath'
import { rig, pointer } from './sceneState'
import { CAMERA_DAMPING, PARALLAX } from './cameraKeyframes'

export default function CameraRig({ breakpoint = 'desktop', reducedMotion = false }) {
  const camera = useThree((s) => s.camera)
  const lookAt = useRef(new THREE.Vector3(rig.tx, rig.ty, rig.tz))
  const desiredPos = useRef(new THREE.Vector3())
  const desiredTarget = useRef(new THREE.Vector3())
  const initialised = useRef(false)

  useFrame((state, dt) => {
    const delta = Math.min(dt, 1 / 20) // clamp after tab switches to avoid lurches

    desiredPos.current.set(rig.px, rig.py, rig.pz)
    desiredTarget.current.set(rig.tx, rig.ty, rig.tz)

    // Mouse parallax: stronger far away, subtle when inside the building
    const dist = desiredPos.current.distanceTo(desiredTarget.current)
    const amp = reducedMotion ? 0 : (PARALLAX[breakpoint] ?? 0) * THREE.MathUtils.clamp(dist / 30, 0.15, 1.2)
    const t = state.clock.elapsedTime
    desiredPos.current.x += pointer.x * amp + Math.sin(t * 0.12) * amp * 0.35
    desiredPos.current.y += pointer.y * amp * 0.5 + Math.sin(t * 0.17) * amp * 0.12

    if (!initialised.current) {
      camera.position.copy(desiredPos.current)
      lookAt.current.copy(desiredTarget.current)
      initialised.current = true
    }

    const smooth = reducedMotion ? 0.05 : CAMERA_DAMPING
    easing.damp3(camera.position, desiredPos.current, smooth, delta)
    easing.damp3(lookAt.current, desiredTarget.current, smooth, delta)
    camera.lookAt(lookAt.current)

    if (Math.abs(camera.fov - rig.fov) > 0.01) {
      easing.damp(camera, 'fov', rig.fov, smooth, delta)
      camera.updateProjectionMatrix()
    }
  })

  return null
}
