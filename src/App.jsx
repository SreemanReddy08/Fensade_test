import { useEffect } from 'react'
import { SmoothScrollProvider, useSmoothScroll } from './lib/SmoothScroll'
import { ScrollTrigger } from './lib/gsap'
import { useStore } from './lib/store'
import { PageTransitionProvider } from './components/PageTransition'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import Experience from './components/Experience'
import About from './components/About'
import Projects from './components/Projects'
import FeaturedProject from './components/FeaturedProject'
import Services from './components/Services'
import Process from './components/Process'
import Materials from './components/Materials'
import Locations from './components/Locations'
import Contact from './components/Contact'
import Footer from './components/Footer'

/** Locks scrolling while the loading screen is up and refreshes triggers after. */
function ScrollLifecycle() {
  const introDone = useStore((s) => s.introDone)
  const { stop, start } = useSmoothScroll()

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    if (!introDone) {
      stop()
      document.documentElement.style.overflow = 'hidden'
      return
    }
    document.documentElement.style.overflow = ''
    start()
    // Re-measure pinned sections once fonts and layout are final
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    ScrollTrigger.refresh()
  }, [introDone, stop, start])

  return null
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <PageTransitionProvider>
        <ScrollLifecycle />
        <div className="grain">
          <LoadingScreen />
          <Cursor />
          <Navbar />
          <main id="main">
            <Experience />
            <About />
            <Projects />
            {/* <FeaturedProject /> */}
            <Services />
            <Process />
            <Materials />
            <Locations />
            <Contact />
          </main>
          <Footer />
        </div>
      </PageTransitionProvider>
    </SmoothScrollProvider>
  )
}
