# Replacing the placeholder 3D model with your own GLB / GLTF

The site ships with a **procedural placeholder villa** (`src/three/ProceduralVilla.jsx`) built from simple shapes. It is not a Fensade Design Studio project. Swapping in a real model takes four steps and touches no React code.

## 1. Prepare the model (Blender, SketchUp, Revit, Rhino, 3ds Max…)

1. **Units and orientation.** Model in metres. Place the building near the origin `(0, 0, 0)` with the ground at `y = 0`, and the main façade facing **+Z** (in Blender that is **-Y**; the glTF exporter converts Z-up to Y-up for you when "+Y Up" is ticked).
2. **Keep it light.** Aim for under ~300k triangles and under ~60 objects. Delete hidden geometry, interior parts the camera never sees, and tiny details that a normal map could carry. Join objects that share a material.
3. **Materials.** Use Principled BSDF materials. For glass, set *Transmission* or a low *Alpha* with Blend Mode = *Alpha Blend*.
4. **Bake lighting (recommended).** Baking ambient occlusion / lighting into textures in Blender (Cycles → Bake) gives a far richer look than real-time lights and costs nothing at runtime. When you do this, lower the light intensities in `src/three/Lights.jsx` and the `sun`/`interior` values in `cameraKeyframes.js`.
5. **Textures.** 1024–2048 px is plenty for most surfaces; use 512 px for small objects. Keep sizes powers of two.
6. **Export** → *File › Export › glTF 2.0* → Format **glTF Binary (.glb)**, include *Selected Objects* or the whole scene, Apply Modifiers ✔, +Y Up ✔.

## 2. Compress it (Draco + WebP)

```bash
npx @gltf-transform/cli optimize fensade-villa.glb fensade-villa.opt.glb \
  --compress draco --texture-compress webp --texture-size 2048
```

This typically shrinks a model by 70–90%. The decoder is already bundled in `public/draco/`, so no CDN is needed. (Run `npm run copy:draco` after upgrading `three`.) KTX2/Basis textures also work if you prefer GPU-compressed textures; see the gltf-transform docs for `--texture-compress ktx2`.

## 3. Point the site at it

1. Copy the file to `public/models/` (e.g. `public/models/fensade-villa.glb`).
2. Create `.env.local` (copy `.env.example`) and set:

   ```bash
   VITE_MODEL_URL=/models/fensade-villa.glb
   ```

3. Restart `npm run dev`.

You can try this right now with the included sample: `VITE_MODEL_URL=/models/sample-villa.glb` (a Draco-compressed export of the placeholder villa).

How it works (`src/three/ArchitecturalModel.jsx`):

- `useGLTF(url, '/draco/')` loads the GLB with Draco support and caches it.
- The whole 3D chunk is lazy-loaded, and the model is wrapped in `<Suspense>`: the canvas shows a "Loading model %" fallback and the loading screen's progress bar follows the real download.
- Every mesh gets `castShadow`/`receiveShadow` automatically.

## 4. Align it

If the model appears at the wrong size, position or angle, edit `MODEL_SETTINGS` in `src/three/ArchitecturalModel.jsx`:

```js
export const MODEL_SETTINGS = {
  position: [0, 0, 0],
  rotation: [0, 0, 0],   // radians, e.g. [0, Math.PI / 2, 0] = 90°
  scale: 1,              // 0.01 if your file is in centimetres, 0.001 for millimetres
}
```

Then **re-frame the camera keyframes** for your building ([CAMERA.md](CAMERA.md)) and **re-render the fallback stills** (see "Fallback stills" in CAMERA.md).

Finally, remove the "Placeholder 3D model" badge in `src/components/Experience.jsx`.

## Notes

- **Animated parts.** The placeholder's pivot door is driven by `rig.door`. With a GLB, animate any named object the same way: get it with `scene.getObjectByName('Door')` inside `GLBModel` and damp its rotation from `rig.door` in a `useFrame`. You can add your own value to the keyframes (e.g. `curtains: 0.5`) and to `keyframeToRigProps` in `sceneState.js`.
- **Several models** (e.g. one per project): call `useGLTF.preload(url)` only for the one in view, and mount the others lazily.
- **Instancing.** Repeated objects (trees, chairs, fins, louvres) should be instanced. gltf-transform's `instance` step (part of `optimize`) converts repeated meshes into `EXT_mesh_gpu_instancing` automatically, which three.js renders as `InstancedMesh`.
- **Low-power devices** never download the model; they see the stills in `public/images/scenes/` and can opt in with "Load interactive 3D".
