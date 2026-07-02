import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const FEATURES = [
  {
    index: '01',
    name: 'Adaptive Cushioning',
    detail: 'Variable-density foam responds to your strike pattern, softening on impact and firming for propulsion. Every step calibrated to you.',
    accent: '#C9A96E',
    tag: 'Sole Technology',
  },
  {
    index: '02',
    name: 'Breathe Mesh Upper',
    detail: 'A single-layer engineered knit with directional airflow zones. Lightweight at 68g. Breathable under load. Structural where it counts.',
    accent: '#4A8FC9',
    tag: 'Upper Construction',
  },
  {
    index: '03',
    name: 'Carbon Fiber Plate',
    detail: 'Full-length carbon embedded between foam layers stores energy at heel strike and releases it explosively at toe-off.',
    accent: '#C9A96E',
    tag: 'Energy System',
  },
  {
    index: '04',
    name: 'Precision Heel Counter',
    detail: 'Molded TPU shell locks the rear-foot without restriction. Eliminates lateral slippage at speed. No break-in required.',
    accent: '#4A8FC9',
    tag: 'Stability',
  },
]

export function SectionFeatures() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from('.feat-eyebrow', {
        opacity: 0, y: 16,
        scrollTrigger: { trigger: '.feat-eyebrow', start: 'top 88%', toggleActions: 'play none none none' },
        duration: 0.7, ease: 'power2.out',
      })

      gsap.from('.feat-headline', {
        yPercent: 108,
        scrollTrigger: { trigger: '.feat-headline-wrap', start: 'top 85%', toggleActions: 'play none none none' },
        duration: 1.0, ease: 'power4.out',
      })

      // Each feature row animates in on scroll past
      document.querySelectorAll('.feat-row').forEach((row) => {
        gsap.from(row.querySelectorAll('.feat-row-inner'), {
          opacity: 0, y: 28,
          stagger: 0.1,
          scrollTrigger: {
            trigger: row,
            start: 'top 82%',
            toggleActions: 'play none none none',
          },
          duration: 0.75, ease: 'power2.out',
        })
        gsap.from(row.querySelector('.feat-divider'), {
          scaleX: 0,
          transformOrigin: 'left center',
          scrollTrigger: {
            trigger: row,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
          duration: 0.8, ease: 'power3.out',
        })
      })

    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative bg-[#06060A] pt-28 pb-24 overflow-hidden">

      <div className="max-w-7xl mx-auto px-8 md:px-16">

        {/* Header */}
        <div className="flex items-center gap-6 mb-14">
          <span className="feat-eyebrow text-[#C9A96E] text-[10px] tracking-[0.45em] uppercase">03 / Technology</span>
          <div className="flex-1 h-[1px] bg-[#141420]" />
        </div>

        <div className="mb-16">
          <div className="feat-headline-wrap overflow-hidden">
            <h2 className="feat-headline font-display text-[#F2EDE4] leading-[0.9] tracking-[0.03em]"
              style={{ fontSize: 'clamp(52px, 9vw, 118px)' }}>
              BUILT
            </h2>
          </div>
          <div className="overflow-hidden">
            <h2 className="feat-headline font-display text-[#1E1E2A] leading-[0.9] tracking-[0.03em]"
              style={{ fontSize: 'clamp(52px, 9vw, 118px)' }}>
              DIFFERENT
            </h2>
          </div>
        </div>

        {/* Feature rows */}
        <div className="space-y-0">
          {FEATURES.map((f) => (
            <div key={f.index} className="feat-row">

              {/* Top divider */}
              <div className="feat-divider h-[1px] bg-[#101018] w-full mb-0" />

              <div className="feat-row-inner grid grid-cols-12 gap-6 py-10 md:py-12 items-start">

                {/* Index number */}
                <div className="col-span-2 md:col-span-1">
                  <span className="font-display text-[#1A1A26] leading-none"
                    style={{ fontSize: 'clamp(28px, 3.5vw, 48px)' }}>
                    {f.index}
                  </span>
                </div>

                {/* Tag */}
                <div className="hidden md:flex col-span-2 pt-1">
                  <span
                    className="text-[9px] tracking-[0.4em] uppercase px-2.5 py-1 border"
                    style={{ color: f.accent, borderColor: `${f.accent}30` }}
                  >
                    {f.tag}
                  </span>
                </div>

                {/* Name */}
                <div className="col-span-10 md:col-span-4">
                  <h3
                    className="font-display leading-tight tracking-[0.02em]"
                    style={{
                      fontSize: 'clamp(26px, 3vw, 42px)',
                      color: '#F2EDE4',
                    }}
                  >
                    {f.name}
                  </h3>
                </div>

                {/* Description */}
                <div className="col-span-12 md:col-span-5 md:pl-6">
                  <p className="text-[#4A4450] leading-relaxed text-sm md:text-[13px] tracking-[0.02em]">
                    {f.detail}
                  </p>
                </div>

              </div>
            </div>
          ))}

          {/* Bottom rule */}
          <div className="h-[1px] bg-[#101018]" />
        </div>

      </div>
    </section>
  )
}
