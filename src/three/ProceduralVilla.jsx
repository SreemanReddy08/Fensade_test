/**
 * ============================================================================
 *  PLACEHOLDER ARCHITECTURE: procedural modern villa
 * ============================================================================
 *  ⚠️  This is NOT a Fensade Design Studio project. It is a lightweight
 *  stand-in built from primitive shapes so the site works before real 3D
 *  assets exist. Swap it for your GLB by setting VITE_MODEL_URL (see
 *  docs/MODEL.md). Nothing else in the app needs to change.
 *
 *  Layout (metres, front faces +Z):
 *    Ground floor glass pavilion   x -9 … 9,     z -5 … 5,   y 0.5 … 4.0
 *    Upper timber volume           x -4.5 … 13,  z -5.5 … 3.5 (cantilevers right)
 *    Entrance + pivot door         x ≈ -3.5,     z = 5
 *    Pool                          x 1.8 … 13.2, z 7.5 … 11.5
 *    Joinery / detail wall         x 3 … 9,      z ≈ -4.9
 *
 *  Performance: repeated parts (fins, mullions, slats, treads, pavers, trees,
 *  chairs) use instancing, so the whole scene is only ~60 draw calls.
 * ============================================================================
 */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Instances, Instance } from '@react-three/drei'
import { easing } from 'maath'
import { getMaterials } from './materials'
import { rig } from './sceneState'

/** Box helper: size [w,h,d] and position [x,y,z]. */
function Block({ size, position, material, rotation, cast = true, receive = true, ...rest }) {
  return (
    <mesh position={position} rotation={rotation} material={material} castShadow={cast} receiveShadow={receive} {...rest}>
      <boxGeometry args={size} />
    </mesh>
  )
}

/** Instanced boxes of one size: `items` is a list of positions (or {position, scale, rotation}). */
function BoxInstances({ size, material, items, cast = true, receive = true }) {
  return (
    <Instances limit={items.length} material={material} castShadow={cast} receiveShadow={receive}>
      <boxGeometry args={size} />
      {items.map((it, i) =>
        Array.isArray(it) ? <Instance key={i} position={it} /> : <Instance key={i} {...it} />,
      )}
    </Instances>
  )
}

function range(from, to, step) {
  const out = []
  for (let v = from; v <= to + 1e-6; v += step) out.push(+v.toFixed(3))
  return out
}

// ─── Landscape ──────────────────────────────────────────────────────────────
const TREE_POSITIONS = [
  [-16, 0, -10, 1.3], [-19, 0, 2, 1.0], [-14, 0, 15, 1.15], [17, 0, -9, 1.2], [20, 0, 2, 0.95],
  [27, 0, 7, 1.1], [-6, 0, -14, 1.25], [6, 0, -14, 1.0], [12, 0, -15, 1.3], [-22, 0, -4, 1.1],
  [-10, 0, 22, 0.9], [10, 0, 21, 1.0], [24, 0, -14, 1.2], [-24, 0, 12, 1.0],
]

function Trees({ m }) {
  return (
    <group>
      <Instances limit={TREE_POSITIONS.length} material={m.trunk} castShadow>
        <cylinderGeometry args={[0.1, 0.16, 3.2, 6]} />
        {TREE_POSITIONS.map(([x, , z, s], i) => (
          <Instance key={i} position={[x, 1.6 * s, z]} scale={s} />
        ))}
      </Instances>
      <Instances limit={TREE_POSITIONS.length} material={m.foliage} castShadow>
        <icosahedronGeometry args={[1.7, 1]} />
        {TREE_POSITIONS.map(([x, , z, s], i) => (
          <Instance key={i} position={[x, 3.9 * s, z]} scale={[s, s * 1.25, s]} rotation={[0, i, 0]} />
        ))}
      </Instances>
      <Instances limit={TREE_POSITIONS.length} material={m.foliageLight} castShadow>
        <icosahedronGeometry args={[1.1, 1]} />
        {TREE_POSITIONS.map(([x, , z, s], i) => (
          <Instance key={i} position={[x + 0.6 * s, 4.9 * s, z - 0.3 * s]} scale={s} rotation={[i, 0, 0]} />
        ))}
      </Instances>
    </group>
  )
}

// ─── Main component ─────────────────────────────────────────────────────────
export default function ProceduralVilla() {
  const m = useMemo(getMaterials, [])
  const door = useRef()

  // Door swing + interior lamp glow follow the scroll timeline (rig.door / rig.interior)
  useFrame((_, dt) => {
    if (door.current) easing.damp(door.current.rotation, 'y', rig.door * 1.35, 0.4, dt)
    m.lamp.emissiveIntensity = 0.6 + rig.interior * 1.2
  })

  const frontMullions = useMemo(
    () => range(-9, 9, 1.8).filter((x) => x < -4.2 || x > -2.8).map((x) => [x, 2.25, 5]),
    [],
  )
  const sideMullions = useMemo(() => range(-5, 5, 2).map((z) => [9, 2.25, z]), [])
  const fins = useMemo(() => range(-2.2, 8.2, 0.4).map((x) => [x, 6.0, 3.72]), [])
  const ceilingSlats = useMemo(() => range(-8.8, 8.8, 0.3).map((x) => [x, 3.93, 0]), [])
  const treads = useMemo(() => Array.from({ length: 13 }, (_, i) => [-1.4 + i * 0.34, 0.5 + (i + 1) * 0.26, -4.45]), [])
  const pavers = useMemo(() => Array.from({ length: 13 }, (_, i) => [-3.5 + (i % 2 ? 0.18 : -0.18), 0.04, 7.6 + i * 1.05]), [])
  const chairs = useMemo(
    () => [
      [2.7, 0.95, 0.7], [3.5, 0.95, 0.7], [4.3, 0.95, 0.7],
      [2.7, 0.95, 2.3], [3.5, 0.95, 2.3], [4.3, 0.95, 2.3],
    ],
    [],
  )

  return (
    <group name="placeholder-villa">
      {/* ── Ground & landscape ─────────────────────────────────────────── */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={m.ground}>
        <circleGeometry args={[90, 48]} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 2]} receiveShadow material={m.lawn}>
        <circleGeometry args={[26, 48]} />
      </mesh>
      <Trees m={m} />
      <Block size={[10, 0.9, 0.4]} position={[-13, 0.45, 13]} material={m.stone} />
      <Block size={[0.4, 0.9, 9]} position={[-18, 0.45, 8.7]} material={m.stone} />
      <Block size={[7, 0.7, 0.4]} position={[15.5, 0.35, 14]} material={m.stone} />

      {/* ── Plinth & pool ──────────────────────────────────────────────── */}
      <Block size={[26, 0.5, 13]} position={[1, 0.25, -0.5]} material={m.concrete} />
      <Block size={[12.4, 0.5, 5.4]} position={[7.5, 0.25, 9.5]} material={m.travertine} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[7.5, 0.47, 9.5]} material={m.water} receiveShadow>
        <planeGeometry args={[11.4, 4.4]} />
      </mesh>
      <Block size={[12.4, 0.3, 1.6]} position={[7.5, 0.35, 6.8]} material={m.woodLight} />
      <Block size={[0.7, 0.35, 1.9]} position={[10.2, 0.68, 6.7]} material={m.fabric} />
      <Block size={[0.7, 0.35, 1.9]} position={[11.4, 0.68, 6.7]} material={m.fabric} />

      {/* ── Entrance: path, steps, blade wall ──────────────────────────── */}
      <BoxInstances size={[1.6, 0.08, 0.7]} material={m.travertine} items={pavers} />
      <Block size={[1.8, 0.33, 0.5]} position={[-3.5, 0.165, 6.25]} material={m.concrete} />
      <Block size={[1.8, 0.17, 0.5]} position={[-3.5, 0.085, 6.75]} material={m.concrete} />
      <Block size={[0.5, 2.9, 9]} position={[-5.4, 1.45, 10]} material={m.stone} />
      <Block size={[0.06, 0.06, 7]} position={[-5.12, 2.2, 10]} material={m.gold} cast={false} />

      {/* ── Ground floor: walls, glass, mullions ───────────────────────── */}
      <Block size={[18, 0.04, 10]} position={[0, 0.52, 0]} material={m.floor} cast={false} />
      <Block size={[18.6, 3.5, 0.3]} position={[0, 2.25, -5.15]} material={m.concrete} />
      <Block size={[0.6, 3.5, 10.6]} position={[-9.3, 2.25, 0]} material={m.stone} />
      <Block size={[4.9, 3.5, 0.04]} position={[-6.55, 2.25, 5]} material={m.glass} cast={false} receive={false} />
      <Block size={[11.9, 3.5, 0.04]} position={[3.05, 2.25, 5]} material={m.glass} cast={false} receive={false} />
      <Block size={[0.04, 3.5, 10]} position={[9, 2.25, 0]} material={m.glass} cast={false} receive={false} />
      <BoxInstances size={[0.07, 3.5, 0.12]} material={m.charcoal} items={frontMullions} />
      <BoxInstances size={[0.12, 3.5, 0.07]} material={m.charcoal} items={sideMullions} />

      {/* Pivot door, hinged at x = -4.1. Rotation is driven by rig.door. */}
      <group ref={door} position={[-4.1, 0.54, 5]}>
        <Block size={[1.2, 3.3, 0.08]} position={[0.6, 1.65, 0]} material={m.wood} />
        <Block size={[0.04, 0.9, 0.05]} position={[1.05, 1.5, 0.07]} material={m.gold} cast={false} />
      </group>

      {/* Timber slatted ceiling (instanced) */}
      <BoxInstances size={[0.07, 0.08, 10]} material={m.woodLight} items={ceilingSlats} cast={false} />

      {/* ── First-floor slab (cantilevers as a canopy over the terrace) ── */}
      <Block size={[22, 0.45, 11.5]} position={[1.5, 4.225, -0.25]} material={m.concrete} />

      {/* ── Upper timber volume ────────────────────────────────────────── */}
      <Block size={[17.5, 3.15, 9]} position={[4.25, 6.025, -1]} material={m.wood} />
      <Block size={[10.6, 2.3, 0.1]} position={[3, 5.95, 3.52]} material={m.glassDark} />
      <BoxInstances size={[0.08, 3.0, 0.32]} material={m.woodLight} items={fins} />
      <Block size={[0.1, 2.2, 6]} position={[13.02, 5.95, -1]} material={m.glassDark} />
      <Block size={[18.7, 0.36, 10.2]} position={[4.25, 7.78, -1]} material={m.charcoal} />
      <Block size={[18.8, 0.05, 10.3]} position={[4.25, 7.59, -1]} material={m.gold} cast={false} />

      {/* Roof terrace balustrade + planter */}
      <Block size={[5, 1, 0.04]} position={[-7, 4.95, 5.35]} material={m.glass} cast={false} receive={false} />
      <Block size={[3.5, 0.5, 0.8]} position={[-7.3, 4.7, -4.8]} material={m.concreteDark} />
      <mesh position={[-7.3, 5.3, -4.8]} scale={[1.6, 0.5, 0.4]} material={m.foliage} castShadow>
        <icosahedronGeometry args={[1, 1]} />
      </mesh>

      {/* ── Interior: living area ──────────────────────────────────────── */}
      <Block size={[4.6, 0.02, 3.3]} position={[-2.2, 0.55, 0.3]} material={m.travertine} cast={false} />
      <Block size={[3.3, 0.42, 0.95]} position={[-2.2, 0.75, -1.1]} material={m.fabric} />
      <Block size={[3.3, 0.48, 0.22]} position={[-2.2, 1.18, -1.5]} material={m.fabric} />
      <Block size={[0.95, 0.42, 1.9]} position={[-0.1, 0.75, -0.3]} material={m.fabric} />
      <mesh position={[-2.4, 0.74, 0.8]} material={m.travertine} castShadow receiveShadow>
        <cylinderGeometry args={[0.6, 0.6, 0.38, 32]} />
      </mesh>
      <mesh position={[-1.4, 0.68, 1.3]} material={m.charcoal} castShadow>
        <cylinderGeometry args={[0.32, 0.32, 0.26, 24]} />
      </mesh>
      <group position={[-0.2, 0, 2.3]} rotation={[0, 2.6, 0]}>
        <Block size={[0.9, 0.4, 0.9]} position={[0, 0.75, 0]} material={m.fabricDark} />
        <Block size={[0.9, 0.55, 0.15]} position={[0, 1.15, -0.4]} material={m.wood} />
      </group>
      {/* floor lamp */}
      <Block size={[0.03, 1.7, 0.03]} position={[-4.1, 1.4, -1.5]} material={m.charcoal} cast={false} />
      <mesh position={[-4.1, 2.25, -1.5]} material={m.lamp}>
        <sphereGeometry args={[0.16, 16, 12]} />
      </mesh>

      {/* Floating stair along the back wall (instanced treads) */}
      <BoxInstances size={[0.3, 0.07, 1.1]} material={m.woodLight} items={treads} />

      {/* Dining */}
      <Block size={[2.6, 0.07, 1.05]} position={[3.5, 1.27, 1.5]} material={m.wood} />
      <Block size={[0.08, 0.72, 0.8]} position={[2.5, 0.9, 1.5]} material={m.charcoal} />
      <Block size={[0.08, 0.72, 0.8]} position={[4.5, 0.9, 1.5]} material={m.charcoal} />
      <BoxInstances size={[0.46, 0.85, 0.46]} material={m.fabricDark} items={chairs} />
      {/* Pendants over the dining table: emissive, glow driven by rig.interior */}
      {[2.7, 3.5, 4.3].map((x) => (
        <group key={x}>
          <Block size={[0.012, 1.3, 0.012]} position={[x, 3.3, 1.5]} material={m.charcoal} cast={false} receive={false} />
          <mesh position={[x, 2.6, 1.5]} material={m.lamp}>
            <sphereGeometry args={[0.15, 20, 14]} />
          </mesh>
        </group>
      ))}

      {/* Kitchen island */}
      <Block size={[2.6, 0.95, 0.95]} position={[7.4, 1.0, -1.6]} material={m.travertine} />
      <Block size={[2.7, 0.05, 1.05]} position={[7.4, 1.5, -1.6]} material={m.charcoal} />

      {/* ── Interior details: joinery wall, brass shelves, objects ─────── */}
      <Block size={[6, 3.1, 0.12]} position={[6, 2.05, -4.94]} material={m.wood} />
      {[1.1, 1.65, 2.2].map((y) => (
        <Block key={y} size={[2.6, 0.035, 0.32]} position={[5.2, y, -4.72]} material={m.gold} />
      ))}
      <mesh position={[4.5, 1.3, -4.72]} material={m.travertine} castShadow>
        <cylinderGeometry args={[0.09, 0.12, 0.36, 20]} />
      </mesh>
      <mesh position={[5.6, 1.85, -4.72]} material={m.charcoal} castShadow>
        <sphereGeometry args={[0.14, 20, 14]} />
      </mesh>
      <mesh position={[6.0, 1.26, -4.72]} material={m.concrete} castShadow>
        <cylinderGeometry args={[0.07, 0.07, 0.28, 16]} />
      </mesh>
      <Block size={[0.5, 0.36, 0.22]} position={[4.9, 2.38, -4.72]} material={m.woodLight} />
      {/* Sculpture on a plinth */}
      <Block size={[0.5, 0.9, 0.5]} position={[3.4, 0.99, -3.6]} material={m.concrete} />
      <mesh position={[3.4, 1.75, -3.6]} material={m.gold} castShadow>
        <torusKnotGeometry args={[0.2, 0.06, 96, 12]} />
      </mesh>
      {/* Indoor plants */}
      {[[-8.4, -4.3], [8.4, 4.2]].map(([x, z]) => (
        <group key={x} position={[x, 0.54, z]}>
          <mesh position={[0, 0.3, 0]} material={m.concreteDark} castShadow>
            <cylinderGeometry args={[0.32, 0.26, 0.6, 20]} />
          </mesh>
          <mesh position={[0, 1.2, 0]} material={m.foliage} castShadow>
            <icosahedronGeometry args={[0.65, 1]} />
          </mesh>
        </group>
      ))}
    </group>
  )
}
