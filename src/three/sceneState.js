/**
 * Mutable scene state shared between GSAP (DOM side) and the render loop.
 * GSAP tweens these plain numbers on scroll; CameraRig/Model/Lights read them
 * every frame. Using a plain object (not React state) avoids re-renders at 60fps.
 */
import { CAMERA_KEYFRAMES } from './cameraKeyframes'

const k0 = CAMERA_KEYFRAMES[0]

export const rig = {
  // camera
  px: k0.position[0], py: k0.position[1], pz: k0.position[2],
  tx: k0.target[0], ty: k0.target[1], tz: k0.target[2],
  fov: k0.fov,
  // model
  modelRotY: k0.modelRotY,
  modelScale: k0.modelScale,
  // lighting
  sun: k0.sun,
  interior: k0.interior,
  // placeholder villa animation
  door: k0.door,
  // intro (0 → 1 after the loading screen)
  intro: 0,
}

/** Normalised pointer, -1..1, updated by the DOM. */
export const pointer = { x: 0, y: 0 }

/** Write a resolved keyframe straight into the rig (no tween). */
export function applyKeyframe(kf) {
  rig.px = kf.position[0]; rig.py = kf.position[1]; rig.pz = kf.position[2]
  rig.tx = kf.target[0]; rig.ty = kf.target[1]; rig.tz = kf.target[2]
  rig.fov = kf.fov
  rig.modelRotY = kf.modelRotY
  rig.modelScale = kf.modelScale
  rig.sun = kf.sun
  rig.interior = kf.interior
  rig.door = kf.door
}

/** Convert a keyframe to the flat props GSAP tweens on `rig`. */
export function keyframeToRigProps(kf) {
  return {
    px: kf.position[0], py: kf.position[1], pz: kf.position[2],
    tx: kf.target[0], ty: kf.target[1], tz: kf.target[2],
    fov: kf.fov,
    modelRotY: kf.modelRotY,
    modelScale: kf.modelScale,
    sun: kf.sun,
    interior: kf.interior,
    door: kf.door,
  }
}
