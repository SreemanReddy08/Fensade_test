/**
 * Responsive breakpoints shared by the UI and the 3D scene.
 * Breakpoints match Tailwind: mobile < 768 <= tablet < 1024 <= desktop.
 * The 3D camera uses `breakpoint` to pick mobile/tablet/desktop camera settings.
 */
import { useEffect, useState } from 'react'

export const BREAKPOINTS = { tablet: 768, desktop: 1024 }

export function getBreakpoint(width) {
  if (width < BREAKPOINTS.tablet) return 'mobile'
  if (width < BREAKPOINTS.desktop) return 'tablet'
  return 'desktop'
}

function read() {
  if (typeof window === 'undefined') return { width: 1440, height: 900, breakpoint: 'desktop' }
  const width = window.innerWidth
  return { width, height: window.innerHeight, breakpoint: getBreakpoint(width) }
}

export function useResponsive() {
  const [state, setState] = useState(read)

  useEffect(() => {
    let raf = 0
    const onResize = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setState(read()))
    }
    window.addEventListener('resize', onResize)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return {
    ...state,
    isMobile: state.breakpoint === 'mobile',
    isTablet: state.breakpoint === 'tablet',
    isDesktop: state.breakpoint === 'desktop',
    isTouch: typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches,
  }
}
