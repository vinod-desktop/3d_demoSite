import { useRef, useLayoutEffect, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function Hero() {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)
  const shoeRef    = useRef<HTMLDivElement>(null)   // scroll: scale + translate
  const tiltRef    = useRef<HTMLDivElement>(null)   // ticker: float + 3D tilt
  const mouse      = useRef({ x: 0, y: 0 })
  const lerped     = useRef({ x: 0, y: 0 })

  /* ── 1. Mouse tracking ───────────────────────────────────────────────── */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth  - 0.5) * 2
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  /* ── 2. Ticker: continuous float + mouse 3D tilt ─────────────────────── */
  useEffect(() => {
    const ticker = () => {
      if (!tiltRef.current) return
      lerped.current.x += (mouse.current.x - lerped.current.x) * 0.055
      lerped.current.y += (mouse.current.y - lerped.current.y) * 0.055
      const floatY = Math.sin(Date.now() / 2800) * 13
      const rotY   =  lerped.current.x * 13
      const rotX   = -lerped.current.y * 9
      tiltRef.current.style.transform =
        `translateY(${floatY}px) perspective(1100px) rotateX(${rotX}deg) rotateY(${rotY}deg)`
    }
    gsap.ticker.add(ticker)
    return () => gsap.ticker.remove(ticker)
  }, [])

  /* ── 3. Entrance — shoe only, hint appears after shoe lands ──────────── */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Hide all text content initially — scroll will reveal it
      gsap.set(['.h-text-group', '.h-title-inner', '.h-tag-line', '.h-cta-btn'], {
        opacity: 0,
      })
      gsap.set(['.h-title-inner', '.h-tag-line'], { yPercent: 110 })

      // Shoe emerges from darkness
      gsap.from(shoeRef.current, {
        opacity: 0,
        scale: 0.88,
        duration: 1.7,
        delay: 0.2,
        ease: 'expo.out',
      })

      // Scroll hint appears after shoe establishes — sole guide for the user
      gsap.from('.h-scroll-hint', {
        opacity: 0,
        duration: 0.8,
        delay: 1.85,
        ease: 'power2.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  /* ── 4. Scroll: reveal everything progressively ──────────────────────── */
  useLayoutEffect(() => {
    const wrapper = wrapperRef.current
    const shoe    = shoeRef.current
    if (!wrapper || !shoe) return

    const st: ScrollTrigger[] = []

    // Text group wrapper opacity (fade in the whole block)
    st.push(ScrollTrigger.create({
      animation: gsap.to('.h-text-group', { opacity: 1, ease: 'none' }),
      trigger: wrapper,
      start: 'top top',
      end: '12% top',
      scrub: 1.2,
    }))

    // JOURNEY title — clip reveal upward
    st.push(ScrollTrigger.create({
      animation: gsap.to('.h-title-inner', { yPercent: 0, ease: 'power2.out' }),
      trigger: wrapper,
      start: 'top top',
      end: '20% top',
      scrub: 1.5,
    }))

    // Tagline lines
    st.push(ScrollTrigger.create({
      animation: gsap.to('.h-tag-line', { yPercent: 0, opacity: 1, stagger: 0.15, ease: 'power2.out' }),
      trigger: wrapper,
      start: '8% top',
      end: '28% top',
      scrub: 1.5,
    }))

    // CTAs
    st.push(ScrollTrigger.create({
      animation: gsap.to('.h-cta-btn', { opacity: 1, y: 0, stagger: 0.12, ease: 'power2.out' }),
      trigger: wrapper,
      start: '14% top',
      end: '32% top',
      scrub: 1.5,
    }))

    // Scroll hint fades out as content appears
    st.push(ScrollTrigger.create({
      animation: gsap.to('.h-scroll-hint', { opacity: 0, ease: 'none' }),
      trigger: wrapper,
      start: '5% top',
      end: '18% top',
      scrub: 1,
    }))

    // Shoe shrinks to top-right corner
    st.push(ScrollTrigger.create({
      animation: gsap.to(shoe, { scale: 0.2, x: '34vw', y: '-37vh', ease: 'power2.inOut' }),
      trigger: wrapper,
      start: '28% top',
      end: '68% top',
      scrub: 1.5,
    }))

    return () => st.forEach((t) => t.kill())
  }, [])

  return (
    <div ref={wrapperRef} style={{ height: '260dvh' }}>
      <section
        ref={sectionRef}
        className="sticky top-0 w-full overflow-hidden bg-[#06060A] flex items-center justify-center"
        style={{ height: '100dvh' }}
      >

        {/* ── Shoe — the sole visual on load ── */}
        <div
          ref={shoeRef}
          className="absolute flex items-center justify-center"
          style={{ isolation: 'isolate', willChange: 'transform' }}
        >
          <div ref={tiltRef} style={{ willChange: 'transform' }}>
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="h-[78vh] w-auto max-w-[88vw] object-contain select-none"
              style={{
                mixBlendMode: 'screen',
                filter: 'drop-shadow(0 0 70px rgba(201,169,110,0.14))',
                pointerEvents: 'none',
                display: 'block',
              }}
            >
              <source src="/hero-product.mp4" type="video/mp4" />
            </video>
          </div>
        </div>

        {/* ── Text group — scroll-revealed, bottom-left ── */}
        <div className="h-text-group absolute bottom-[10vh] left-8 md:left-16 lg:left-24 pointer-events-none">

          {/* Brand title */}
          <div className="overflow-hidden mb-3">
            <h1
              className="h-title-inner font-display leading-none tracking-[0.06em] text-[#F2EDE4]"
              style={{ fontSize: 'clamp(64px, 11vw, 148px)' }}
            >
              JOURNEY
            </h1>
          </div>

          {/* Tagline */}
          <div className="mb-9 space-y-1">
            <div className="overflow-hidden">
              <p
                className="h-tag-line font-light tracking-[0.15em] text-[#F2EDE4]"
                style={{ fontSize: 'clamp(14px, 1.8vw, 22px)' }}
              >
                Every step.
              </p>
            </div>
            <div className="overflow-hidden">
              <p
                className="h-tag-line font-light italic tracking-[0.15em] text-[#5A5450]"
                style={{ fontSize: 'clamp(14px, 1.8vw, 22px)' }}
              >
                Redefined.
              </p>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex items-center gap-7 pointer-events-auto">
            <button className="h-cta-btn relative overflow-hidden group px-7 py-3.5 border border-[#C9A96E] text-[#C9A96E] text-xs tracking-[0.3em] uppercase hover:text-[#06060A] transition-colors duration-500">
              <span className="relative z-10">Explore Collection</span>
              <span className="absolute inset-0 bg-[#C9A96E] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
            </button>
            <button className="h-cta-btn flex items-center gap-3 text-[#4A4440] text-xs tracking-[0.3em] uppercase hover:text-[#F2EDE4] transition-colors duration-300">
              <span className="w-8 h-[1px] bg-current transition-colors duration-300" />
              Watch Film
            </button>
          </div>
        </div>

        {/* ── Scroll hint — visible from load, fades as content appears ── */}
        <div className="h-scroll-hint absolute bottom-10 right-10 flex flex-col items-center gap-3 pointer-events-none">
          <span
            className="text-[#252530] text-[9px] tracking-[0.45em] uppercase"
            style={{ writingMode: 'vertical-rl' }}
          >
            Scroll to explore
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-[#252530] to-transparent" />
        </div>

      </section>
    </div>
  )
}
