/**
 * ============================================================================
 *  📷  CAMERA KEYFRAMES: EDIT CAMERA COORDINATES HERE
 * ============================================================================
 *
 *  The scroll journey is a list of keyframes. Scroll progress moves the
 *  camera smoothly from one keyframe to the next (GSAP ScrollTrigger timeline
 *  in src/components/Experience.jsx), and CameraRig.jsx damps the motion so
 *  there are never sudden jumps.
 *
 *  Units are scene units (1 unit ≈ 1 metre for the placeholder villa).
 *  Axes (three.js default): +X = right, +Y = up, +Z = towards the viewer.
 *  The placeholder villa sits around the origin; its front faces +Z.
 *
 *  Each keyframe:
 *    position     [x, y, z]  where the camera stands
 *    target       [x, y, z]  the point the camera looks at
 *    fov          vertical field of view in degrees (lower = more telephoto)
 *    modelRotY    model rotation around Y in radians (Math.PI = 180°)
 *    modelScale   uniform model scale
 *    sun          sunlight intensity
 *    interior     interior (warm) light intensity
 *    door         entrance pivot door, 0 = closed … 1 = open (placeholder villa)
 *    responsive   optional overrides for 'mobile' and 'tablet'. On narrow
 *                 screens pull the camera back and widen the fov so the
 *                 building still fits the frame.
 *
 *  HOW TO FIND NEW COORDINATES (full guide: docs/CAMERA.md)
 *    1. Run `npm run dev` and open http://localhost:5173/?debug
 *    2. Debug mode swaps the scroll camera for OrbitControls and draws a
 *       coloured marker + look-line for each keyframe below.
 *    3. Orbit (left drag), pan (right drag), zoom (wheel) to frame the shot.
 *    4. Press  C  → the current position/target is logged to the console and
 *       copied to your clipboard, ready to paste here.
 *    5. Press 1–6 to jump the debug camera to an existing keyframe.
 *  When you swap in your own GLB model, you must redo these coordinates.
 * ============================================================================
 */

export const CAMERA_KEYFRAMES = [
  // ── 0 · HERO ─────────────────────────────────────────────────────────────
  // Three-quarter view of the whole villa. Mouse movement adds gentle parallax.
  {
    id: 'hero',
    label: 'Hero',
    position: [21, 8.5, 25],
    target: [-2.5, 3.4, 1],
    fov: 38,
    modelRotY: -0.12,
    modelScale: 1,
    sun: 2.6,
    interior: 0.6,
    door: 0,
    responsive: {
      mobile: { position: [30, 12, 40], fov: 50, target: [2, -2, 0] }, // building sits high, text below
      tablet: { position: [26, 10, 32], fov: 44 },
    },
  },

  // ── 1 · EXTERIOR APPROACH ────────────────────────────────────────────────
  // Low, eye-level view from the start of the stepping-stone path.
  {
    id: 'approach',
    label: 'Exterior approach',
    position: [-9, 2.0, 30],
    target: [-2.5, 2.8, 3],
    fov: 40,
    modelRotY: 0,
    modelScale: 1,
    sun: 2.4,
    interior: 0.9,
    door: 0,
    responsive: {
      mobile: { position: [-10, 2.4, 36], fov: 52 },
      tablet: { position: [-10, 2.2, 33], fov: 46 },
    },
  },

  // ── 2 · ENTRANCE ─────────────────────────────────────────────────────────
  // Standing beside the stone blade wall, the pivot door swings open.
  {
    id: 'entrance',
    label: 'Entrance',
    position: [-3.8, 1.75, 11.5],
    target: [-3.2, 1.9, 3],
    fov: 42,
    modelRotY: 0,
    modelScale: 1,
    sun: 2.0,
    interior: 1.4,
    door: 1,
    responsive: {
      mobile: { position: [-3.8, 1.8, 13.5], fov: 56 },
    },
  },

  // ── 3 · LIVING AREA ──────────────────────────────────────────────────────
  // Inside, from the back corner, looking across living + dining to the pool.
  {
    id: 'living',
    label: 'Living area',
    position: [-8.1, 2.0, -3.7],
    target: [2.5, 1.1, 3.6],
    fov: 52,
    modelRotY: 0,
    modelScale: 1,
    sun: 1.6,
    interior: 2.2,
    door: 1,
    responsive: {
      mobile: { position: [-8.3, 2.1, -4.0], fov: 66 },
    },
  },

  // ── 4 · INTERIOR DETAILS ─────────────────────────────────────────────────
  // Close-up on the joinery wall, brass shelf and sculpture.
  {
    id: 'details',
    label: 'Interior details',
    position: [2.2, 1.55, -0.6],
    target: [5.4, 1.35, -4.6],
    fov: 40,
    modelRotY: 0,
    modelScale: 1,
    sun: 1.4,
    interior: 2.6,
    door: 1,
    responsive: {
      mobile: { position: [1.6, 1.6, 0.4], fov: 56 },
    },
  },

  // ── 5 · FINAL ARCHITECTURAL OVERVIEW ─────────────────────────────────────
  // High aerial view; the model turns slightly to reveal the cantilever.
  {
    id: 'overview',
    label: 'Final overview',
    position: [-24, 22, 28],
    target: [1.5, 2, 0],
    fov: 36,
    modelRotY: 0.35,
    modelScale: 0.96,
    sun: 2.8,
    interior: 1.2,
    door: 0,
    responsive: {
      mobile: { position: [-34, 30, 40], fov: 48 },
      tablet: { position: [-28, 25, 33], fov: 42 },
    },
  },
]

/** Resolve a keyframe for the current breakpoint ('mobile' | 'tablet' | 'desktop'). */
export function resolveKeyframe(kf, breakpoint) {
  const o = kf.responsive?.[breakpoint] ?? {}
  return { ...kf, ...o }
}

/** Mouse parallax strength per breakpoint (scene units). 0 disables it. */
export const PARALLAX = { desktop: 1.2, tablet: 0.5, mobile: 0 }

/** How quickly the camera catches up with the scroll target (seconds). Higher = smoother, laggier. */
export const CAMERA_DAMPING = 0.35
