# Camera coordinates for the scroll journey

All camera shots live in **one file**: `src/three/cameraKeyframes.js`.

```js
{
  id: 'entrance',
  label: 'Entrance',
  position: [-3.8, 1.75, 11.5],  // where the camera stands  (x, y, z)
  target:   [-3.2, 1.9, 3],      // the point it looks at    (x, y, z)
  fov: 42,                       // vertical field of view, degrees
  modelRotY: 0, modelScale: 1,   // model transform at this scene
  sun: 2.0, interior: 1.4,       // light intensities
  door: 1,                       // placeholder door: 0 closed … 1 open
  responsive: { mobile: { position: [-3.8, 1.8, 13.5], fov: 56 } },
}
```

## How scroll drives the camera

1. `src/components/Experience.jsx → buildCameraTimeline()` creates **one GSAP timeline** with a ScrollTrigger (`scrub: 1.2`) spanning the whole hero + walkthrough.
2. The timeline is measured in **vh**, so timeline time equals scroll distance. Each scene gets a **hold** (camera rests while you read) and a **move** (tween to the next keyframe, `power2.inOut`).
3. The tweens animate a plain object, `rig` (`src/three/sceneState.js`), never the camera directly.
4. `src/three/CameraRig.jsx` runs every frame and **damps** the real camera towards `rig` (`CAMERA_DAMPING`), adds mouse parallax and a slow idle drift, then calls `camera.lookAt(target)`.

Because of the scrub smoothing plus damping, fast scrolling, jumping to a section, or resizing the window never produces a sudden camera jump.

Tuning knobs:

| Constant | File | Effect |
| --- | --- | --- |
| `SCENE_VH` | `Experience.jsx` | Scroll length of each scene. Bigger = slower journey |
| `HOLD` | `Experience.jsx` | Fraction of each scene where the camera rests |
| `scrub: 1.2` | `Experience.jsx` | Seconds of lag between scroll and timeline |
| `CAMERA_DAMPING` | `cameraKeyframes.js` | Seconds for the camera to catch up (smoothness) |
| `PARALLAX` | `cameraKeyframes.js` | Mouse parallax strength per breakpoint |

## Finding coordinates: the visual way (recommended)

1. `npm run dev` and open **http://localhost:5173/?debug**
2. Debug mode replaces the scroll camera with **OrbitControls** and draws every keyframe:
   - **sphere** = camera position, **cube** = target, **dashed line** = view direction, with a numbered label
   - an **axes helper** at the origin (red +X, green +Y, blue +Z) and a 1 m **grid**
3. Frame your shot: left-drag orbit, right-drag pan, wheel zoom. The panel at the bottom shows the live `pos`, `target` and `fov`.
4. Press **C**. The current pose is logged to the console and copied to your clipboard:

   ```
   position: [-6.42, 2.1, 4.87],
   target: [2.95, 1.2, -0.4],
   fov: 50,
   ```

5. Paste it into the keyframe in `cameraKeyframes.js`. Save; Vite hot-reloads.
6. Press **1–6** to jump to existing keyframes and compare.
7. Press **E** to export the current model as a `.glb` (useful as a massing reference in Blender).

Check the result by opening the site without `?debug` and scrolling. Test a narrow window too (or DevTools device mode) and add `responsive.mobile` / `responsive.tablet` overrides where the building no longer fits.

## Finding coordinates: by calculation (Vector3)

Sometimes you know what you want to look at and from which direction. Use three.js vector maths, for example in the browser console in debug mode or a scratch file:

```js
import * as THREE from 'three'

// Look at the front door from 8 m away, at eye height, slightly from the left.
const target = new THREE.Vector3(-3.5, 1.7, 5)          // door centre
const direction = new THREE.Vector3(-0.3, 0, 1).normalize() // from the target towards the camera
const distance = 8
const position = target.clone().addScaledVector(direction, distance)
console.log(position.toArray()) // → camera position
```

Frame a whole object automatically from its bounding box:

```js
const box = new THREE.Box3().setFromObject(model)
const size = box.getSize(new THREE.Vector3())
const center = box.getCenter(new THREE.Vector3())
const fov = THREE.MathUtils.degToRad(40)
const fitDistance = (Math.max(size.x, size.y, size.z) / 2) / Math.tan(fov / 2) * 1.2 // 20% margin
const position = center.clone().add(new THREE.Vector3(1, 0.5, 1).normalize().multiplyScalar(fitDistance))
```

Orbit around a point with spherical coordinates:

```js
const s = new THREE.Spherical(25 /* radius */, THREE.MathUtils.degToRad(65) /* from vertical */, THREE.MathUtils.degToRad(40) /* around Y */)
const position = new THREE.Vector3().setFromSpherical(s).add(center)
```

## Helper markers in your own scene

To place a marker while experimenting (e.g. to check a target point), drop this anywhere inside the `<Canvas>`:

```jsx
<mesh position={[-3.5, 1.7, 5]}>
  <sphereGeometry args={[0.2]} />
  <meshBasicMaterial color="red" />
</mesh>
<axesHelper args={[2]} position={[-3.5, 1.7, 5]} />
```

## Rules of thumb for cinematic, jump-free shots

- **Eye level** is about `y = 1.6–1.8` for interiors; exterior hero shots read well from 6–12 m up.
- Keep **consecutive keyframes reasonably close** or make sure the straight line between them doesn't cut through solid walls (glass and door openings are fine).
- Interior shots need a **wider fov** (48–60); exteriors look more architectural with a **narrow fov** (32–40), which reduces perspective distortion.
- Change **either** a big position move **or** a big rotation between neighbouring scenes, not both at once.
- On mobile (portrait), pull the camera back and widen the fov in `responsive.mobile`.

## Fallback stills

Low-powered devices and browsers without WebGL see `public/images/scenes/<keyframe-id>.jpg` instead of the live scene. After changing the model or keyframes, re-render them:

1. Run `npm run build && npm run preview`.
2. Open `http://localhost:4173/?tier=high` in a 1920×1080 window, hide the text overlays (DevTools: set `visibility:hidden` on the content layer), scroll to each scene and take a screenshot (DevTools → *Capture screenshot*), or automate it with Playwright.
3. Save as JPG (quality ~75–80) with the keyframe id as the file name: `hero.jpg`, `approach.jpg`, `entrance.jpg`, `living.jpg`, `details.jpg`, `overview.jpg`.
