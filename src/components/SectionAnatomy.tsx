import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const LEFT_CALLOUTS = [
  { label: 'BREATHE MESH', sub: '360° engineered airflow upper', y: 1 },
  { label: 'ADAPTIVE SOLE', sub: 'Multi-density foam stack', y: 2 },
]

const RIGHT_CALLOUTS = [
  { label: 'HEEL LOCK', sub: 'Internal counter support', y: 1 },
  { label: 'CARBON PLATE', sub: 'Propulsive energy return', y: 2 },
]

const STATS = [
  { num: '7', suffix: '+', unit: 'Layers', label: 'Sole Construction' },
  { num: '40', suffix: '%', unit: 'More', label: 'Energy Return' },
  { num: '0.2', suffix: 'mm', unit: '', label: 'Build Tolerance' },
]

export function SectionAnatomy() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      // Eyebrow + title
      gsap.from('.anat-eyebrow', {
        opacity: 0, y: 18,
        scrollTrigger: { trigger: '.anat-eyebrow', start: 'top 88%', toggleActions: 'play none none none' },
        duration: 0.7, ease: 'power2.out',
      })
      gsap.from('.anat-heading', {
        yPercent: 110, stagger: 0.12,
        scrollTrigger: { trigger: '.anat-heading-wrap', start: 'top 85%', toggleActions: 'play none none none' },
        duration: 1.0, ease: 'power4.out',
      })

      // Shoe
      gsap.from('.anat-shoe-wrap', {
        opacity: 0, scale: 0.92,
        scrollTrigger: { trigger: '.anat-shoe-wrap', start: 'top 80%', toggleActions: 'play none none none' },
        duration: 1.1, ease: 'expo.out',
      })

      // Left annotation lines — scale from right (dot is on the right end)
      gsap.from('.anat-line-left', {
        scaleX: 0,
        transformOrigin: 'right center',
        stagger: 0.18,
        scrollTrigger: { trigger: '.anat-annot-area', start: 'top 72%', toggleActions: 'play none none none' },
        duration: 0.7, ease: 'power3.out',
        delay: 0.3,
      })

      // Right annotation lines — scale from left (dot is on the left end)
      gsap.from('.anat-line-right', {
        scaleX: 0,
        transformOrigin: 'left center',
        stagger: 0.18,
        scrollTrigger: { trigger: '.anat-annot-area', start: 'top 72%', toggleActions: 'play none none none' },
        duration: 0.7, ease: 'power3.out',
        delay: 0.3,
      })

      // Callout labels
      gsap.from('.anat-label', {
        opacity: 0,
        stagger: 0.15,
        scrollTrigger: { trigger: '.anat-annot-area', start: 'top 70%', toggleActions: 'play none none none' },
        duration: 0.5, ease: 'power2.out',
        delay: 0.65,
      })

      // Stats
      gsap.from('.anat-stat', {
        opacity: 0, y: 24,
        stagger: 0.14,
        scrollTrigger: { trigger: '.anat-stats', start: 'top 85%', toggleActions: 'play none none none' },
        duration: 0.7, ease: 'power2.out',
      })

    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-[#06060A] pt-28 pb-24 overflow-hidden">

      {/* Top rule */}
      <div className="max-w-7xl mx-auto px-8 md:px-16 mb-14">
        <div className="flex items-center gap-6 mb-10">
          <span className="anat-eyebrow text-[#C9A96E] text-[10px] tracking-[0.45em] uppercase">02 / Anatomy</span>
          <div className="flex-1 h-[1px] bg-[#141420]" />
        </div>

        <div className="anat-heading-wrap overflow-hidden">
          <h2 className="anat-heading font-display text-[#F2EDE4] leading-[0.9] tracking-[0.03em]"
            style={{ fontSize: 'clamp(52px, 9vw, 120px)' }}>
            ENGINEERED
          </h2>
        </div>
        <div className="overflow-hidden">
          <h2 className="anat-heading font-display text-[#1E1E2A] leading-[0.9] tracking-[0.03em]"
            style={{ fontSize: 'clamp(52px, 9vw, 120px)' }}>
            FOR MOTION
          </h2>
        </div>
      </div>

      {/* Annotation area */}
      <div className="anat-annot-area max-w-7xl mx-auto px-8 md:px-16">
        <div className="flex items-center gap-0">

          {/* Left callouts */}
          <div className="hidden md:flex flex-col gap-14 flex-1 pr-6">
            {LEFT_CALLOUTS.map((c, i) => (
              <div key={i} className="flex items-center justify-end gap-3">
                <div className="anat-label text-right">
                  <p className="text-[#F2EDE4] text-[10px] tracking-[0.32em] uppercase font-medium leading-tight">
                    {c.label}
                  </p>
                  <p className="text-[#3A3A46] text-[10px] tracking-[0.08em] mt-1">{c.sub}</p>
                </div>
                {/* Line then dot */}
                <div className="flex items-center flex-shrink-0">
                  <div className="anat-line-left h-[1px] w-14 bg-gradient-to-r from-transparent to-[#C9A96E]" />
                  <div className="w-[5px] h-[5px] rounded-full bg-[#C9A96E] ring-1 ring-[#C9A96E]/30 flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>

          {/* Shoe */}
          <div className="anat-shoe-wrap flex-shrink-0" style={{ width: 'clamp(280px, 42vw, 580px)' }}>
            <video
              autoPlay loop muted playsInline
              className="w-full h-auto object-contain"
              style={{
                mixBlendMode: 'screen',
                filter: 'drop-shadow(0 0 50px rgba(201,169,110,0.10))',
                display: 'block',
              }}
            >
              <source src="/hero-product.mp4" type="video/mp4" />
            </video>
          </div>

          {/* Right callouts */}
          <div className="hidden md:flex flex-col gap-14 flex-1 pl-6">
            {RIGHT_CALLOUTS.map((c, i) => (
              <div key={i} className="flex items-center gap-3">
                {/* Dot then line */}
                <div className="flex items-center flex-shrink-0">
                  <div className="w-[5px] h-[5px] rounded-full bg-[#4A8FC9] ring-1 ring-[#4A8FC9]/30 flex-shrink-0" />
                  <div className="anat-line-right h-[1px] w-14 bg-gradient-to-r from-[#4A8FC9] to-transparent" />
                </div>
                <div className="anat-label">
                  <p className="text-[#F2EDE4] text-[10px] tracking-[0.32em] uppercase font-medium leading-tight">
                    {c.label}
                  </p>
                  <p className="text-[#3A3A46] text-[10px] tracking-[0.08em] mt-1">{c.sub}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Mobile callouts — stacked list below shoe */}
        <div className="md:hidden mt-10 grid grid-cols-2 gap-6">
          {[...LEFT_CALLOUTS, ...RIGHT_CALLOUTS].map((c, i) => (
            <div key={i} className="anat-label border-l border-[#1E1E2A] pl-4">
              <p className="text-[#F2EDE4] text-[10px] tracking-[0.28em] uppercase font-medium">{c.label}</p>
              <p className="text-[#3A3A46] text-[10px] mt-1">{c.sub}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div className="anat-stats max-w-7xl mx-auto px-8 md:px-16 mt-20 pt-10 border-t border-[#0E0E18]">
        <div className="grid grid-cols-3 gap-6 md:gap-12">
          {STATS.map((s, i) => (
            <div key={i} className="anat-stat">
              <div className="flex items-baseline gap-1">
                <span className="font-display text-[#C9A96E] leading-none"
                  style={{ fontSize: 'clamp(36px, 5vw, 68px)' }}>
                  {s.num}
                </span>
                <span className="font-display text-[#3A3A48]"
                  style={{ fontSize: 'clamp(20px, 3vw, 40px)' }}>
                  {s.suffix}
                </span>
                {s.unit && (
                  <span className="text-[#3A3A48] text-[10px] tracking-[0.2em] uppercase ml-1">{s.unit}</span>
                )}
              </div>
              <p className="text-[#2E2E3A] text-[10px] tracking-[0.3em] uppercase mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

    </section>
  )
}
