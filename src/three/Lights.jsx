/**
 * Lighting setup, kept deliberately small for performance:
 *   • 1 hemisphere light       (soft sky/ground fill, no shadows)
 *   • 1 directional "sun"      (the ONLY shadow-casting light)
 *   • 2 warm point lights      (interior glow, no shadows)
 *   • Environment built from Lightformers (local, no HDR download) for reflections
 *   • Shadows are re-rendered only while something moves (model rotation,
 *     door, intro), otherwise frozen: a cheap "baked" approach.
 *
 * Intensities are scroll-driven: rig.sun / rig.interior come from the camera
 * keyframes (src/three/cameraKeyframes.js).
 *
 * With a real model, prefer baking lighting in Blender (lightmaps / baked
 * textures) and lowering these intensities. See docs/MODEL.md.
 */
import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Environment, Lightformer } from '@react-three/drei'
import { easing } from 'maath'
import { rig } from './sceneState'

export default function Lights({ tier = 'high' }) {
  const sun = useRef()
  const warmA = useRef()
  const warmB = useRef()
  const shadowSize = tier === 'high' ? 2048 : 1024

  useFrame((_, dt) => {
    if (sun.current) easing.damp(sun.current, 'intensity', rig.sun, 0.4, dt)
    if (warmA.current) easing.damp(warmA.current, 'intensity', rig.interior * 6, 0.4, dt)
    if (warmB.current) easing.damp(warmB.current, 'intensity', rig.interior * 4, 0.4, dt)
  })

  return (
    <>
      <hemisphereLight args={['#fff6e8', '#b9ad99', 0.9]} />
      <directionalLight
        ref={sun}
        position={[18, 26, 14]}
        intensity={rig.sun}
        color="#fff1dc"
        castShadow
        shadow-mapSize={[shadowSize, shadowSize]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-camera-near={1}
        shadow-camera-far={80}
      />
      {/* Interior warm lights: over the dining table and by the detail wall */}
      <pointLight ref={warmA} position={[3.5, 2.4, 1.5]} color="#ffc98a" distance={9} decay={2} intensity={0} />
      <pointLight ref={warmB} position={[5.2, 2.6, -3.4]} color="#ffd29c" distance={7} decay={2} intensity={0} />

      {/* Reflections/ambient from simple light cards: no network request */}
      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={2} color="#fff4e2" position={[0, 6, 8]} scale={[20, 6, 1]} />
        <Lightformer form="rect" intensity={1} color="#d8cfbf" position={[-10, 3, -6]} rotation-y={Math.PI / 2} scale={[20, 4, 1]} />
        <Lightformer form="ring" intensity={3} color="#ffe6b8" position={[8, 10, -10]} scale={4} />
      </Environment>

      <ShadowScheduler />
    </>
  )
}

/**
 * Renders the shadow map only when the scene geometry actually moves.
 * Camera movement alone does not invalidate a directional light's shadows.
 */
function ShadowScheduler() {
  const gl = useThree((s) => s.gl)
  const last = useRef({ rot: NaN, door: NaN, intro: NaN, frames: 0 })

  useEffect(() => {
    gl.shadowMap.autoUpdate = false
    gl.shadowMap.needsUpdate = true
    return () => {
      gl.shadowMap.autoUpdate = true
    }
  }, [gl])

  useFrame(() => {
    const l = last.current
    const moved =
      Math.abs(l.rot - rig.modelRotY) > 1e-4 || Math.abs(l.door - rig.door) > 1e-4 || Math.abs(l.intro - rig.intro) > 1e-4
    // keep updating ~1s after motion stops so damped objects settle with correct shadows
    l.frames = moved || Number.isNaN(l.rot) ? 60 : Math.max(0, l.frames - 1)
    if (l.frames > 0) gl.shadowMap.needsUpdate = true
    l.rot = rig.modelRotY
    l.door = rig.door
    l.intro = rig.intro
  })
  return null
}
