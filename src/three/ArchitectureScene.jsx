/**
 * ArchitectureScene: the WebGL canvas.
 * This file (and everything it imports: three, R3F, drei, postprocessing) is
 * lazy-loaded by src/components/Experience.jsx, so the loading screen and the
 * page text appear before the heavy 3D code has downloaded.
 */
import { Suspense, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { AdaptiveDpr, PerformanceMonitor, useProgress, Html } from '@react-three/drei'
import * as THREE from 'three'
import ArchitecturalModel from './ArchitecturalModel'
import CameraRig from './CameraRig'
import Lights from './Lights'
import Effects from './Effects'
import DebugTools from './DebugTools'
import { CAMERA_KEYFRAMES, resolveKeyframe } from './cameraKeyframes'
import { appStore } from '../lib/store'

/** Reports GLB/texture loading progress to the DOM loading screen. */
function ProgressReporter() {
  const { progress, active } = useProgress()
  useEffect(() => {
    appStore.set({ loadProgress: active ? progress : 100 })
  }, [progress, active])
  return null
}

/** Marks the scene ready after the first real frame (model mounted). */
function ReadySignal() {
  const [done, setDone] = useState(false)
  useFrame(() => {
    if (done) return
    setDone(true)
    requestAnimationFrame(() => appStore.set({ sceneReady: true }))
  })
  return null
}

/** Fallback shown inside the canvas while the GLB streams in. */
function ModelFallback() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div style={{ font: '500 11px Manrope, sans-serif', letterSpacing: '0.3em', color: '#6f685e', whiteSpace: 'nowrap' }}>
        LOADING MODEL {Math.round(progress)}%
      </div>
    </Html>
  )
}

export default function ArchitectureScene({ tier = 'high', breakpoint = 'desktop', reducedMotion = false, active = true, debug = false }) {
  const [dpr, setDpr] = useState(tier === 'high' ? 1.75 : 1.25)
  const start = resolveKeyframe(CAMERA_KEYFRAMES[0], breakpoint)

  return (
    <Canvas
      shadows
      dpr={[1, dpr]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: start.position, fov: start.fov, near: 0.1, far: 220 }}
      gl={{ antialias: tier !== 'high', powerPreference: 'high-performance', toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      onCreated={({ gl, scene }) => {
        gl.shadowMap.type = THREE.PCFShadowMap
        scene.background = new THREE.Color('#ece6dc')
        scene.fog = new THREE.Fog('#ece6dc', 45, 130)
      }}
      aria-label="Interactive 3D model of a placeholder modern villa"
      role="img"
    >
      {/* Drop resolution automatically if the frame rate falls */}
      <PerformanceMonitor onDecline={() => setDpr(1)} onIncline={() => setDpr(tier === 'high' ? 1.75 : 1.25)} />
      <AdaptiveDpr pixelated={false} />

      <Lights tier={tier} />
      <Suspense fallback={<ModelFallback />}>
        <ArchitecturalModel />
        <ReadySignal />
      </Suspense>
      <ProgressReporter />

      {debug ? <DebugTools breakpoint={breakpoint} /> : <CameraRig breakpoint={breakpoint} reducedMotion={reducedMotion} />}
      {tier === 'high' && !debug && <Effects />}
    </Canvas>
  )
}
