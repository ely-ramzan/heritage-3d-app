import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SmoothScroll from './components/SmoothScroll.jsx'
import Scene from './components/canvas/Scene.jsx'
import OverlayUI from './components/dom/OverlayUI.jsx'
import { useStore } from './store/useStore.js'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const wrapRef = useRef(null)
  const setScrollProgress = useStore((s) => s.setScrollProgress)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setScrollProgress(self.progress),
    })

    ScrollTrigger.refresh()

    return () => {
      st.kill()
    }
  }, [setScrollProgress])

  return (
    <SmoothScroll>
      <div ref={wrapRef} className="relative w-full">
        <Scene />
        <div className="relative z-10">
          <OverlayUI />
        </div>
      </div>
    </SmoothScroll>
  )
}

export default App
