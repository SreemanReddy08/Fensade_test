/**
 * ============================================================================
 *  ARCHITECTURAL MODEL: where the real GLB/GLTF goes
 * ============================================================================
 *  1. Export your model from Blender/SketchUp/Revit → glTF Binary (.glb).
 *  2. Compress it:  npx gltf-transform optimize in.glb out.glb --compress draco --texture-compress webp
 *  3. Put it in /public/models/  (e.g. /public/models/fensade-villa.glb)
 *  4. Set VITE_MODEL_URL=/models/fensade-villa.glb in .env.local
 *  5. Adjust MODEL_SETTINGS below so it sits at the origin at real-world scale,
 *     then re-frame the camera keyframes (src/three/cameraKeyframes.js).
 *
 *  Until VITE_MODEL_URL is set, the procedural placeholder villa is shown.
 *  Full guide: docs/MODEL.md
 * ============================================================================
 */
import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import { easing } from 'maath'
import { rig } from './sceneState'
import ProceduralVilla from './ProceduralVilla'

export const MODEL_URL = import.meta.env.VITE_MODEL_URL || ''
const DRACO_PATH = import.meta.env.VITE_DRACO_PATH || '/draco/'

/**
 * Transform applied to your GLB so it lines up with the camera keyframes.
 * 1 unit should equal 1 metre. The front of the building should face +Z.
 */
export const MODEL_SETTINGS = {
  position: [0, 0, 0],
  rotation: [0, 0, 0], // radians, e.g. [0, Math.PI / 2, 0] to turn 90°
  scale: 1, // e.g. 0.01 if your file is in centimetres
}

function GLBModel({ url }) {
  // useGLTF suspends while loading (Suspense fallback shows) and caches the result.
  // Second argument enables Draco decoding from our local /public/draco/ copy.
  const { scene } = useGLTF(url, DRACO_PATH)

  const model = useMemo(() => {
    scene.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true
        obj.receiveShadow = true
        // Baked lightmaps exported from Blender arrive as obj.material.lightMap;
        // they are used automatically. Glass should be transparent in the source file.
      }
    })
    return scene
  }, [scene])

  return (
    <primitive
      object={model}
      position={MODEL_SETTINGS.position}
      rotation={MODEL_SETTINGS.rotation}
      scale={MODEL_SETTINGS.scale}
    />
  )
}

// Start downloading as soon as this (lazy) chunk loads, before the component mounts.
if (MODEL_URL) useGLTF.preload(MODEL_URL, DRACO_PATH)

export default function ArchitecturalModel() {
  const group = useRef()

  // Scroll-driven model rotation and scale (values come from the GSAP timeline
  // via `rig`). The intro value lifts and scales the model in after loading.
  useFrame((_, dt) => {
    const g = group.current
    if (!g) return
    easing.damp(g.rotation, 'y', rig.modelRotY, 0.5, dt)
    const s = rig.modelScale * (0.9 + 0.1 * rig.intro)
    easing.damp3(g.scale, [s, s, s], 0.5, dt)
    g.position.y = (1 - rig.intro) * -1.2
  })

  useEffect(() => {
    if (!MODEL_URL) return
    console.info(`[Fensade] Loading architectural model from ${MODEL_URL}`)
  }, [])

  return <group ref={group}>{MODEL_URL ? <GLBModel url={MODEL_URL} /> : <ProceduralVilla />}</group>
}
