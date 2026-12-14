/**
 * ============================================================================
 *  EXPERIENCE: hero + scroll-driven 3D walkthrough
 * ============================================================================
 *  Layout:
 *    #experience (tall wrapper)
 *      ├─ sticky stage (100svh): the 3D canvas (or static fallback)
 *      └─ content layer (pulled up over the stage):
 *            Hero (100svh) + one panel per journey scene (SCENE_VH each)
 *
 *  GSAP MASTER TIMELINE (see buildCameraTimeline below)
 *    One ScrollTrigger scrubs a timeline whose duration is measured in "vh"
 *    so timeline time == scroll distance. Each scene gets:
 *      HOLD (camera rests while text is read) → MOVE (tween to next keyframe)
 *    The tween targets the plain `rig` object; CameraRig.jsx then damps the
 *    real camera towards it, so there are no sudden jumps.
 * ============================================================================
 */
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { gsap, useGSAP, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'
import { useResponsive } from '../hooks/useResponsive'
import { useDeviceTier } from '../hooks/useDeviceTier'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { CAMERA_KEYFRAMES, resolveKeyframe } from '../three/cameraKeyframes'
import { rig, applyKeyframe, keyframeToRigProps } from '../three/sceneState'
import { journeyScenes } from '../data/journey'
import { appStore } from '../lib/store'
import Hero from './Hero'
import SceneFallback from './SceneFallback'

// Lazy-load all 3D code (three, R3F, drei, postprocessing) in its own chunk.
const ArchitectureScene = lazy(() => import('../three/ArchitectureScene'))

const SCENE_VH = 140 // height of each journey panel, in vh. Larger = slower camera.
const HOLD = 0.32 // fraction of each segment where the camera rests on a scene

function buildCameraTimeline(wrapper, breakpoint) {
  const kfs = CAMERA_KEYFRAMES.map((k) => resolveKeyframe(k, breakpoint))
  applyKeyframe(kfs[0])

  // Timeline time is in vh. Hero = 100vh, then SCENE_VH per scene.
  // Scene i (1-based) is "centred" at: 100 + (i - 1) * SCENE_VH + SCENE_VH / 2 - 50
  const arrive = (i) => (i === 0 ? 0 : 100 + (i - 1) * SCENE_VH + SCENE_VH / 2 - 50)
  const total = 100 + (kfs.length - 1) * SCENE_VH - 100 // scrollable distance of wrapper

  const tl = gsap.timeline({
    defaults: { ease: 'power2.inOut' },
    scrollTrigger: {
      trigger: wrapper,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1.2, // seconds of smoothing between scroll and timeline
      invalidateOnRefresh: true,
    },
  })

  for (let i = 1; i < kfs.length; i++) {
    const from = arrive(i - 1)
    const to = arrive(i)
    const holdTime = i === 1 ? 20 : (to - from) * HOLD
    tl.fromTo(
      rig,
      keyframeToRigProps(kfs[i - 1]),
      { ...keyframeToRigProps(kfs[i]), duration: to - from - holdTime, immediateRender: false },
      from + holdTime,
    )
  }
  tl.to({}, { duration: Math.max(0, total - tl.duration()) }) // pad to full length
  // Sync the rig with the current scroll position (e.g. after a reload mid-page)
  if (tl.scrollTrigger?.progress > 0) tl.progress(tl.scrollTrigger.progress)
  else applyKeyframe(kfs[0])
  return tl
}

export default function Experience() {
  const wrapper = useRef(null)
  const stage = useRef(null)
  const { breakpoint } = useResponsive()
  const tier = useDeviceTier()
  const reducedMotion = useReducedMotion()
  const [optIn, setOptIn] = useState(false)
  const [visible, setVisible] = useState(true)
  const [sceneIndex, setSceneIndex] = useState(0)
  const debug = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('debug')

  const use3D = tier === 'high' || tier === 'mid' || optIn

  // If we are not rendering WebGL, tell the loading screen it can finish.
  useEffect(() => {
    if (!use3D) appStore.set({ sceneReady: true, loadProgress: 100 })
  }, [use3D])

  // Pause rendering when the experience is off-screen (saves battery/GPU)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: '100px' })
    io.observe(wrapper.current)
    return () => io.disconnect()
  }, [])

  // ── Camera timeline (rebuilt when the breakpoint changes) ───────────────
  useGSAP(
    () => {
      const tl = buildCameraTimeline(wrapper.current, breakpoint)
      // Track which scene is active for the progress rail / fallback images
      ScrollTrigger.create({
        trigger: wrapper.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          const t = self.progress * tl.duration()
          const idx = t < 50 ? 0 : Math.min(journeyScenes.length, Math.floor((t - 50) / SCENE_VH) + 1)
          setSceneIndex((p) => (p === idx ? p : idx))
        },
      })
    },
    { dependencies: [breakpoint], scope: wrapper, revertOnUpdate: true },
  )

  // ── Scene text panels: fade/slide in and out as they cross the viewport ──
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.utils.toArray('[data-scene-panel]').forEach((panel) => {
        const inner = panel.querySelector('[data-scene-inner]')
        gsap
          .timeline({ scrollTrigger: { trigger: panel, start: 'top 75%', end: 'bottom 25%', scrub: true } })
          .fromTo(inner, { autoAlpha: 0, y: 80 }, { autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out' })
          .to(inner, { autoAlpha: 1, duration: 0.4 })
          .to(inner, { autoAlpha: 0, y: -80, duration: 0.3, ease: 'power2.in' })
      })
      // Section transition: the stage dims slightly as the experience ends
      gsap.to(stage.current.querySelector('[data-stage-fade]'), {
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: wrapper.current, start: 'bottom 115%', end: 'bottom bottom', scrub: true },
      })
    },
    { scope: wrapper },
  )

  return (
    <div id="experience" ref={wrapper} className="relative">
      {/* ── Sticky 3D stage ─────────────────────────────────────────────── */}
      <div ref={stage} className="sticky top-0 z-0 h-[100svh] w-full overflow-hidden bg-bone">
        {use3D ? (
          <Suspense fallback={<SceneFallback index={0} />}>
            <ArchitectureScene tier={optIn && tier === 'low' ? 'mid' : tier} breakpoint={breakpoint} reducedMotion={reducedMotion} active={visible} debug={debug} />
          </Suspense>
        ) : (
          <SceneFallback index={sceneIndex} onLoad3D={tier === 'low' ? () => setOptIn(true) : undefined} />
        )}

        {/* Legibility gradients (pointer-events none so the canvas stays interactive in debug) */}
        {!debug && (
          <>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ivory/85 via-ivory/30 to-transparent md:from-ivory/75 md:via-ivory/10" />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ivory/70 to-transparent" />
            {/* Mobile: stronger bottom fade so the hero copy reads cleanly over the model */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-ivory via-ivory/75 to-transparent md:hidden" />
            <div data-stage-fade className="pointer-events-none absolute inset-0 bg-ivory opacity-0" />
            <SceneRail index={sceneIndex} />
            <p className="placeholder-badge absolute right-5 bottom-5 sm:right-8 sm:bottom-8">Placeholder 3D model</p>
          </>
        )}
      </div>

      {/* ── Content layer over the stage ────────────────────────────────── */}
      <div className={`relative z-10 -mt-[100svh] ${debug ? 'pointer-events-none opacity-0' : ''}`}>
        <Hero />
        <section aria-label="3D architectural walkthrough">
          {journeyScenes.map((s) => (
            <div key={s.id} data-scene-panel className="flex items-center" style={{ height: `${SCENE_VH}vh` }}>
              <div className={`container-x flex ${s.align === 'right' ? 'md:justify-end' : ''}`}>
                <article data-scene-inner className="max-w-md rounded-sm bg-ivory/75 p-7 backdrop-blur-md md:bg-ivory/60 md:p-10">
                  <p className="eyebrow mb-5 flex items-center gap-3 text-gold">
                    <span>{s.index}</span>
                    <span className="h-px w-8 bg-current" aria-hidden="true" />
                    <span>{s.kicker}</span>
                  </p>
                  <h3 className="display text-[clamp(2.2rem,4.5vw,3.8rem)]">{s.title}</h3>
                  <p className="mt-5 leading-relaxed text-warm">{s.body}</p>
                </article>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  )
}

/** Vertical progress rail listing the walkthrough scenes. */
function SceneRail({ index }) {
  return (
    <ol aria-hidden="true" className="absolute top-1/2 right-5 hidden -translate-y-1/2 flex-col gap-4 md:flex lg:right-10">
      {journeyScenes.map((s, i) => {
        const on = index === i + 1
        return (
          <li key={s.id} className="flex items-center justify-end gap-3">
            <span className={`text-[0.62rem] tracking-[0.25em] uppercase transition-all duration-500 ${on ? 'text-charcoal opacity-100' : 'translate-x-2 text-warm opacity-0'}`}>
              {s.kicker}
            </span>
            <span className={`block h-px transition-all duration-500 ${on ? 'w-10 bg-gold' : 'w-4 bg-charcoal/30'}`} />
          </li>
        )
      })}
    </ol>
  )
}
