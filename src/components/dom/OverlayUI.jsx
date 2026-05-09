import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function revealFromTo(target, delay = 0) {
  gsap.fromTo(
    target,
    { opacity: 0, y: 36 },
    {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: 'power2.out',
      delay,
      scrollTrigger: {
        trigger: target,
        start: 'top 88%',
        end: 'top 60%',
        toggleActions: 'play none none reverse',
      },
    },
  )
}

export default function OverlayUI() {
  const rootRef = useRef(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const ctx = gsap.context(() => {
      const historyText = root.querySelector('[data-reveal="history-text"]')
      const restorationTitle = root.querySelector('[data-reveal="restoration-title"]')
      const restorationBody = root.querySelector('[data-reveal="restoration-body"]')
      const ctaTitle = root.querySelector('[data-reveal="cta-title"]')
      const ctaButton = root.querySelector('[data-reveal="cta-button"]')

      if (historyText) revealFromTo(historyText)
      if (restorationTitle) revealFromTo(restorationTitle)
      if (restorationBody) revealFromTo(restorationBody, 0.12)
      if (ctaTitle) revealFromTo(ctaTitle)
      if (ctaButton) revealFromTo(ctaButton, 0.1)
    }, root)

    ScrollTrigger.refresh()

    return () => ctx.revert()
  }, [])

  return (
    <div ref={rootRef} className="pointer-events-none relative w-full">
      <section
        className="hero-section h-screen flex flex-col items-center justify-center text-center"
        aria-label="Hero"
      >
        <h1 className="pointer-events-auto font-serif text-4xl uppercase tracking-[0.35em] text-white sm:text-5xl md:text-6xl lg:text-7xl">
          Wazir Khan Mosque
        </h1>
        <p className="pointer-events-auto mt-6 text-base text-white/70 md:text-lg">
          Scroll to unearth history.
        </p>
      </section>

      <section
        className="history-section h-screen flex items-center justify-start px-[10%]"
        aria-label="History"
      >
        <p
          data-reveal="history-text"
          className="pointer-events-auto max-w-md text-base leading-relaxed text-white md:text-lg"
        >
          A masterpiece of Mughal architecture. Every brick tells a story of an
          empire&apos;s golden age.
        </p>
      </section>

      <section
        className="restoration-section flex h-screen items-center justify-end px-[10%] text-right"
        aria-label="Restoration"
      >
        <div className="pointer-events-auto flex max-w-md flex-col items-end">
          <h2
            data-reveal="restoration-title"
            className="font-serif text-3xl uppercase tracking-[0.2em] text-white md:text-4xl"
          >
            The Golden Era
          </h2>
          <p
            data-reveal="restoration-body"
            className="mt-4 text-base leading-relaxed text-white md:text-lg"
          >
            Witness the glory restored from the ashes of time.
          </p>
        </div>
      </section>

      <section
        className="cta-section flex h-screen flex-col items-center justify-center text-center"
        aria-label="Call to action"
      >
        <h2
          data-reveal="cta-title"
          className="pointer-events-auto font-serif text-3xl uppercase tracking-[0.2em] text-white md:text-4xl"
        >
          Preserve the Heritage
        </h2>
        <button
          type="button"
          data-reveal="cta-button"
          className="pointer-events-auto mt-10 border border-white px-10 py-3 text-sm uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-white hover:text-[#050505]"
        >
          Explore Archives
        </button>
      </section>
    </div>
  )
}
