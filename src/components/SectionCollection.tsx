import { useRef, useLayoutEffect, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const SHOES = [
  {
    id: 'form',
    index: '01',
    name: 'FORM 01',
    colorway: 'Silver Mist / Ice Grey',
    story:
      'Stripped to essentials. Built on a heritage silhouette with a modern foam stack — the Form 01 is a daily driver that earns its place in any rotation.',
    features: [
      'Engineered single-layer mesh upper',
      'Zoom Air cushion — 12mm stack',
      '7mm heel-to-toe drop',
      'Recycled rubber outsole compound',
    ],
    price: '$189',
    accent: '#4A8FC9',
    image: '/shoe-form-removebg-preview.png',
    flip: false,
  },
  {
    id: 'drift',
    index: '02',
    name: 'DRIFT',
    colorway: 'Sakura / Cloud Blue',
    story:
      'Designed for the in-between. The Drift blurs performance and lifestyle with a 28mm pillow-soft midsole and a fashion-forward knit silhouette.',
    features: [
      'Single-piece seamless knit',
      '28mm cloud stack midsole',
      'Ortholite memory foam insole',
      'All-day ergonomic geometry',
    ],
    price: '$165',
    accent: '#C9A96E',
    image: '/shoe-drift-removebg-preview.png',
    flip: true,
  },
  {
    id: 'strike',
    index: '03',
    name: 'STRIKE X',
    colorway: 'Obsidian / Velocity Red',
    story:
      'Competition geometry. The Strike X carries a full-length carbon plate and race-tuned midsole for athletes training at sub-elite pace.',
    features: [
      'Full-length carbon propulsion plate',
      'Aggressive multi-directional outsole',
      'Internal TPU heel lockdown counter',
      'Race-geometry last — narrow fit',
    ],
    price: '$240',
    accent: '#C9A96E',
    image: '/shoe-strike-removebg-preview.png',
    flip: false,
  },
  {
    id: 'apex',
    index: '04',
    name: 'APEX PRO',
    colorway: 'Phantom / Racing Red',
    story:
      'Engineered at the limit. The Apex Pro fuses an aggressive sport aesthetic with dual-density cushioning for athletes who never ease up.',
    features: [
      'Dual-density EVA/TPU midsole',
      'Reinforced lateral stability cage',
      'Sport-tuned damping geometry',
      'Precision padded ankle collar',
    ],
    price: '$215',
    accent: '#4A8FC9',
    image: '/shoe-apex-removebg-preview.png',
    flip: true,
  },
]

export function SectionCollection() {
  const sectionRef = useRef<HTMLElement>(null)
  const mouse      = useRef({ x: 0, y: 0 })
  const lerped     = useRef({ x: 0, y: 0 })

  /* ── Mouse tracking ─────────────────────────────────────────────────── */
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth  - 0.5) * 2
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  /* ── Ticker: float + 3D tilt across all shoe images ─────────────────── */
  useEffect(() => {
    const ticker = () => {
      lerped.current.x += (mouse.current.x - lerped.current.x) * 0.055
      lerped.current.y += (mouse.current.y - lerped.current.y) * 0.055
      const rotY =  lerped.current.x * 11
      const rotX = -lerped.current.y * 8
      const now  = Date.now()

      document.querySelectorAll<HTMLElement>('.shoe-tilt-el').forEach((el) => {
        // Each shoe has a different float phase so they don't all bob in sync
        const phase  = parseFloat(el.dataset.phase ?? '0')
        const floatY = Math.sin(now / 2800 + phase * Math.PI * 0.55) * 11
        el.style.transform =
          `translateY(${floatY}px) perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg)`
      })
    }
    gsap.ticker.add(ticker)
    return () => gsap.ticker.remove(ticker)
  }, [])

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      // Section header
      gsap.from('.coll-eyebrow', {
        opacity: 0, y: 16,
        scrollTrigger: { trigger: '.coll-eyebrow', start: 'top 88%', toggleActions: 'play none none none' },
        duration: 0.7, ease: 'power2.out',
      })
      gsap.from('.coll-heading', {
        yPercent: 110, stagger: 0.12,
        scrollTrigger: { trigger: '.coll-heading-wrap', start: 'top 85%', toggleActions: 'play none none none' },
        duration: 1.0, ease: 'power4.out',
      })

      // Per-shoe animations
      SHOES.forEach((shoe) => {
        const id = shoe.id

        // Shoe image: parallax as it scrolls through viewport
        gsap.to(`.shoe-${id}-img`, {
          y: -70,
          ease: 'none',
          scrollTrigger: {
            trigger: `.shoe-${id}-wrap`,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        })

        // Shoe image entrance
        gsap.from(`.shoe-${id}-img`, {
          opacity: 0,
          x: shoe.flip ? -60 : 60,
          scale: 0.94,
          scrollTrigger: {
            trigger: `.shoe-${id}-wrap`,
            start: 'top 78%',
            toggleActions: 'play none none none',
          },
          duration: 1.2, ease: 'expo.out',
        })

        // Content items — stagger in
        gsap.from(`.shoe-${id}-item`, {
          opacity: 0, y: 30, stagger: 0.1,
          scrollTrigger: {
            trigger: `.shoe-${id}-wrap`,
            start: 'top 74%',
            toggleActions: 'play none none none',
          },
          duration: 0.75, ease: 'power2.out',
          delay: 0.25,
        })

        // Accent line scales in
        gsap.from(`.shoe-${id}-rule`, {
          scaleX: 0,
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: `.shoe-${id}-wrap`,
            start: 'top 72%',
            toggleActions: 'play none none none',
          },
          duration: 0.9, ease: 'power3.out',
          delay: 0.15,
        })
      })

    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-[#06060A]">

      {/* Section header */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 pt-28 pb-16">
        <div className="flex items-center gap-6 mb-10">
          <span className="coll-eyebrow text-[#C9A96E] text-[10px] tracking-[0.45em] uppercase">
            04 / Collection
          </span>
          <div className="flex-1 h-[1px] bg-[#141420]" />
        </div>
        <div className="coll-heading-wrap overflow-hidden">
          <h2 className="coll-heading font-display text-[#F2EDE4] leading-[0.9] tracking-[0.03em]"
            style={{ fontSize: 'clamp(52px, 9vw, 118px)' }}>
            EXPLORE THE
          </h2>
        </div>
        <div className="overflow-hidden">
          <h2 className="coll-heading font-display text-[#1E1E2A] leading-[0.9] tracking-[0.03em]"
            style={{ fontSize: 'clamp(52px, 9vw, 118px)' }}>
            COLLECTION
          </h2>
        </div>
      </div>

      {/* Shoe sections */}
      {SHOES.map((shoe, i) => (
        <div
          key={shoe.id}
          className={`shoe-${shoe.id}-wrap relative border-t border-[#0C0C14]`}
        >
          {/* Subtle background tint per shoe */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `radial-gradient(ellipse 55% 60% at ${shoe.flip ? '30%' : '70%'} 50%, ${shoe.accent}07 0%, transparent 70%)`,
            }}
          />

          <div className="relative max-w-7xl mx-auto px-8 md:px-16 py-20 md:py-28">
            <div className={`flex flex-col ${shoe.flip ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 md:gap-0`}>

              {/* ── Image column ── */}
              <div className="w-full md:w-[55%] flex items-center justify-center">
                {/* parallax wrapper — GSAP animates y here */}
                <div
                  className={`shoe-${shoe.id}-img w-full max-w-[520px] md:max-w-none`}
                  style={{ maxHeight: '62vh' }}
                >
                  {/* tilt + float wrapper — ticker animates transform here */}
                  <div
                    className="shoe-tilt-el"
                    data-phase={String(i)}
                    style={{ willChange: 'transform' }}
                  >
                    <img
                      src={shoe.image}
                      alt={shoe.name}
                      className="w-full h-full object-contain select-none"
                      style={{
                        filter: `drop-shadow(0 20px 60px ${shoe.accent}22)`,
                        maxHeight: '62vh',
                        display: 'block',
                      }}
                      draggable={false}
                    />
                  </div>
                </div>
              </div>

              {/* ── Content column ── */}
              <div className={`w-full md:w-[45%] ${shoe.flip ? 'md:pr-16' : 'md:pl-16'}`}>

                {/* Accent rule */}
                <div
                  className={`shoe-${shoe.id}-rule h-[2px] w-10 mb-8`}
                  style={{ backgroundColor: shoe.accent }}
                />

                {/* Index */}
                <p className={`shoe-${shoe.id}-item text-[10px] tracking-[0.45em] uppercase mb-4`}
                  style={{ color: shoe.accent }}>
                  {shoe.index} / {shoe.colorway}
                </p>

                {/* Name */}
                <div className="overflow-hidden mb-6">
                  <h3
                    className={`shoe-${shoe.id}-item font-display text-[#F2EDE4] leading-none tracking-[0.04em]`}
                    style={{ fontSize: 'clamp(40px, 5.5vw, 72px)' }}
                  >
                    {shoe.name}
                  </h3>
                </div>

                {/* Story */}
                <p className={`shoe-${shoe.id}-item text-[#4A4450] text-sm leading-relaxed tracking-[0.02em] mb-8 max-w-sm`}>
                  {shoe.story}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-10">
                  {shoe.features.map((f, fi) => (
                    <li
                      key={fi}
                      className={`shoe-${shoe.id}-item flex items-start gap-3`}
                    >
                      <span className="mt-[6px] w-[4px] h-[4px] rounded-full flex-shrink-0"
                        style={{ backgroundColor: shoe.accent }} />
                      <span className="text-[#6A6460] text-[11px] tracking-[0.06em]">{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Divider */}
                <div className={`shoe-${shoe.id}-item h-[1px] bg-[#0E0E18] mb-8`} />

                {/* Price + CTAs */}
                <div className={`shoe-${shoe.id}-item flex items-end justify-between flex-wrap gap-6`}>
                  <div>
                    <p className="text-[#2E2E3A] text-[9px] tracking-[0.4em] uppercase mb-1">Starting at</p>
                    <span className="font-display text-[#F2EDE4] leading-none"
                      style={{ fontSize: 'clamp(28px, 3.5vw, 44px)' }}>
                      {shoe.price}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <button
                      className="px-6 py-3 text-[#06060A] text-[10px] tracking-[0.3em] uppercase font-medium transition-colors duration-300 hover:opacity-90"
                      style={{ backgroundColor: shoe.accent }}
                    >
                      Explore
                    </button>
                    <button className="flex items-center gap-2 text-[#2E2E3A] text-[10px] tracking-[0.3em] uppercase hover:text-[#F2EDE4] transition-colors duration-300">
                      <span className="w-6 h-[1px] bg-current" />
                      Save
                    </button>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Bottom index watermark */}
          <div className="absolute bottom-6 right-8 md:right-16 pointer-events-none select-none">
            <span className="font-display text-[#0A0A12] leading-none"
              style={{ fontSize: 'clamp(80px, 12vw, 160px)' }}>
              {String(i + 1).padStart(2, '0')}
            </span>
          </div>
        </div>
      ))}

    </section>
  )
}
