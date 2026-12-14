/**
 * ============================================================================
 *  CAMERA DEBUG MODE: open the site with ?debug in the URL
 * ============================================================================
 *  • OrbitControls replace the scroll camera, so you can fly around freely.
 *  • Every keyframe in cameraKeyframes.js is drawn as a marker:
 *      sphere = camera position, small cube = look-at target, line = view direction
 *  • Axes helper at the origin (red = +X, green = +Y, blue = +Z) and a 1 m grid.
 *  • Keyboard:
 *      C       log + copy the current camera position/target (paste into keyframes)
 *      1 … 6   jump to keyframe 1 … 6
 *      E       export the current model as a .glb (handy as a Blender starting point)
 * ============================================================================
 */
import { useEffect, useRef, useState } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { OrbitControls, Line, Html } from '@react-three/drei'
import { CAMERA_KEYFRAMES, resolveKeyframe } from './cameraKeyframes'

const COLORS = ['#e4572e', '#f3a712', '#29bf12', '#00a5cf', '#7b2cbf', '#1c1b19']
const fmt = (v) => `[${v.toArray().map((n) => +n.toFixed(2)).join(', ')}]`

export default function DebugTools({ breakpoint }) {
  const controls = useRef()
  const { camera, scene } = useThree()
  const [hud, setHud] = useState('')

  useEffect(() => {
    const kf = resolveKeyframe(CAMERA_KEYFRAMES[0], breakpoint)
    camera.position.set(...kf.position)
    controls.current?.target.set(...kf.target)
    controls.current?.update()

    const onKey = async (e) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return
      const key = e.key.toLowerCase()
      if (key === 'c') {
        const snippet = `position: ${fmt(camera.position)},\ntarget: ${fmt(controls.current.target)},\nfov: ${Math.round(camera.fov)},`
        console.log(`%c[Camera keyframe]\n${snippet}`, 'color:#b89b5e;font-weight:bold')
        try {
          await navigator.clipboard.writeText(snippet)
        } catch {
          /* clipboard may be blocked; console output still works */
        }
      }
      const n = Number(e.key)
      if (n >= 1 && n <= CAMERA_KEYFRAMES.length) {
        const k = resolveKeyframe(CAMERA_KEYFRAMES[n - 1], breakpoint)
        camera.position.set(...k.position)
        camera.fov = k.fov
        camera.updateProjectionMatrix()
        controls.current.target.set(...k.target)
        controls.current.update()
      }
      if (key === 'e') exportGLB(scene)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [camera, scene, breakpoint])

  // live readout
  const tick = useRef(0)
  useFrame(() => {
    if (++tick.current % 10 || !controls.current) return
    setHud(`pos ${fmt(camera.position)}   target ${fmt(controls.current.target)}   fov ${Math.round(camera.fov)}`)
  })

  return (
    <>
      <OrbitControls ref={controls} makeDefault enableDamping />
      <axesHelper args={[5]} />
      <gridHelper args={[60, 60, '#b89b5e', '#cfc7b8']} position={[0, 0.02, 0]} />
      {CAMERA_KEYFRAMES.map((raw, i) => {
        const k = resolveKeyframe(raw, breakpoint)
        const c = COLORS[i % COLORS.length]
        return (
          <group key={k.id}>
            <mesh position={k.position}>
              <sphereGeometry args={[0.35, 16, 12]} />
              <meshBasicMaterial color={c} />
            </mesh>
            <mesh position={k.target}>
              <boxGeometry args={[0.3, 0.3, 0.3]} />
              <meshBasicMaterial color={c} />
            </mesh>
            <Line points={[k.position, k.target]} color={c} lineWidth={1.5} dashed dashSize={0.4} gapSize={0.2} />
            <Html position={k.position} center distanceFactor={40} style={{ pointerEvents: 'none' }}>
              <div style={{ background: c, color: '#fff', padding: '2px 8px', borderRadius: 4, font: '600 12px sans-serif', whiteSpace: 'nowrap' }}>
                {i + 1} · {k.label}
              </div>
            </Html>
          </group>
        )
      })}
      <Html fullscreen style={{ pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', left: 12, bottom: 12, background: 'rgba(28,27,25,.85)', color: '#f4f1ea', padding: '10px 14px', borderRadius: 8, font: '12px/1.6 ui-monospace, monospace', maxWidth: 'calc(100% - 24px)' }}>
          <strong style={{ color: '#d4c194' }}>DEBUG CAMERA</strong> · drag to orbit, right-drag to pan, wheel to zoom · <b>C</b> copy pose · <b>1–6</b> keyframes · <b>E</b> export GLB
          <br />
          {hud}
        </div>
      </Html>
    </>
  )
}

async function exportGLB(scene) {
  const { GLTFExporter } = await import('three/examples/jsm/exporters/GLTFExporter.js')
  const target = scene.getObjectByName('placeholder-villa') ?? scene
  // Instanced meshes are exported via EXT_mesh_gpu_instancing
  new GLTFExporter().parse(
    target,
    (result) => {
      const blob = new Blob([result], { type: 'model/gltf-binary' })
      const a = document.createElement('a')
      a.href = URL.createObjectURL(blob)
      a.download = 'fensade-placeholder.glb'
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 2000)
    },
    (err) => console.error('[GLB export failed]', err),
    { binary: true },
  )
}

