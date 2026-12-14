/**
 * Post-processing, used only on 'high' tier devices (desktop GPUs).
 * Kept subtle: gentle bloom on the brass/lamps, soft vignette, and a light
 * film-grain noise for the cinematic finish. Each pass costs GPU time, so add
 * more (e.g. N8AO ambient occlusion, DepthOfField) only if frame rate allows.
 */
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing'

export default function Effects() {
  return (
    <EffectComposer multisampling={4}>
      <Bloom intensity={0.35} luminanceThreshold={0.85} luminanceSmoothing={0.2} mipmapBlur />
      <Noise opacity={0.025} />
      <Vignette offset={0.25} darkness={0.55} />
    </EffectComposer>
  )
}
