/**
 * Static fallback for the 3D experience.
 * Used while the 3D chunk downloads, on low-powered devices, and when WebGL
 * is unavailable. It cross-fades pre-rendered stills of each camera keyframe
 * as the visitor scrolls, so the story still works without WebGL.
 *
 * Stills live in /public/images/scenes/<keyframe-id>.jpg. Re-render them
 * whenever you change the model or camera (see docs/CAMERA.md → "Fallback stills").
 */
import { CAMERA_KEYFRAMES } from '../three/cameraKeyframes'

export default function SceneFallback({ index = 0, onLoad3D }) {
  return (
    <div className="absolute inset-0">
      {CAMERA_KEYFRAMES.map((k, i) => (
        <img
          key={k.id}
          src={`/images/scenes/${k.id}.jpg`}
          alt={i === 0 ? 'Rendered view of a placeholder modern villa' : ''}
          aria-hidden={i === 0 ? undefined : true}
          width="1920"
          height="1080"
          loading={i === 0 ? 'eager' : 'lazy'}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out"
          style={{ opacity: i === index ? 1 : 0 }}
        />
      ))}
      {onLoad3D && (
        <button type="button" onClick={onLoad3D} className="btn-light absolute right-5 bottom-16 z-20 shadow-lg sm:right-8 sm:bottom-20">
          Load interactive 3D
        </button>
      )}
    </div>
  )
}
