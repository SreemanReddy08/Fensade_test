/**
 * Decides how much 3D the device gets:
 *   'high' : full scene, shadows, post-processing
 *   'mid'  : full scene, cheaper shadows, no post-processing (tablets/phones)
 *   'low'  : static fallback image, with an opt-in "Load 3D" button
 *   'none' : WebGL not available, static fallback only
 *
 * Force a tier for testing with ?tier=high|mid|low|none in the URL.
 */
import { useMemo } from 'react'

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!(window.WebGL2RenderingContext && canvas.getContext('webgl2')) || !!canvas.getContext('webgl')
  } catch {
    return false
  }
}

export function detectTier() {
  if (typeof window === 'undefined') return 'high'
  const forced = new URLSearchParams(window.location.search).get('tier')
  if (['high', 'mid', 'low', 'none'].includes(forced)) return forced
  if (!hasWebGL()) return 'none'

  const nav = navigator
  const cores = nav.hardwareConcurrency || 4
  const memory = nav.deviceMemory || 4 // GB, Chromium only
  const saveData = nav.connection?.saveData
  const slowNet = ['slow-2g', '2g'].includes(nav.connection?.effectiveType)
  if (saveData || slowNet || cores <= 2 || memory <= 2) return 'low'

  const mobile = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 1024
  return mobile ? 'mid' : 'high'
}

export function useDeviceTier() {
  return useMemo(detectTier, [])
}
