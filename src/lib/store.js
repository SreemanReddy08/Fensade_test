/**
 * Tiny observable store (no dependency). Used to share state between the
 * DOM (React UI) and the 3D scene, which lives in a separate lazy-loaded chunk.
 *
 *   appStore.get().sceneReady
 *   appStore.set({ sceneReady: true })
 *   const ready = useStore((s) => s.sceneReady)
 */
import { useSyncExternalStore } from 'react'

function createStore(initial) {
  let state = initial
  const listeners = new Set()
  return {
    get: () => state,
    set: (partial) => {
      state = { ...state, ...(typeof partial === 'function' ? partial(state) : partial) }
      listeners.forEach((l) => l(state))
    },
    subscribe: (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
  }
}

export const appStore = createStore({
  loadProgress: 0, // 0..100 asset loading progress reported by the 3D scene
  sceneReady: false, // first frame of the 3D scene rendered (or fallback shown)
  introDone: false, // loading screen finished, hero animations may start
  menuOpen: false,
  activeSection: 'home',
})

export function useStore(selector) {
  return useSyncExternalStore(appStore.subscribe, () => selector(appStore.get()))
}
