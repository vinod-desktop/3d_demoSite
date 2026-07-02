import { useRef, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function SectionCampaign() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      gsap.from('.camp-word', {
        yPercent: 110,
        stagger: 0.12,
        scrollTrigger: {
          trigger: '.camp-text-block',
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
        duration: 1.1, ease: 'power4.out',
      })

      gsap.from('.camp-sub', {
        opacity: 0, y: 20,
        scrollTrigger: {
          trigger: '.camp-text-block',
          start: 'top 72%',
          toggleActions: 'play none none none',
        },
        duration: 0.8, ease: 'power2.out',
        delay: 0.55,
      })

      gsap.from('.camp-cta', {
        opacity: 0, y: 16,
        scrollTrigger: {
          trigger: '.camp-text-block',
          start: 'top 68%',
          toggleActions: 'play none none none',
        },
        duration: 0.7, ease: 'power2.out',
        delay: 0.75,
      })

      gsap.from('.camp-glow', {
        opacity: 0, scale: 0.4,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          toggleActions: 'play none none none',
        },
        duration: 2.0, ease: 'expo.out',
      })

    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#06060A] flex flex-col items-center justify-center overflow-hidden py-28 md:py-36"
      style={{ minHeight: '100vh' }}
    >
      {/* Atmospheric glow */}
      <div
        className="camp-glow absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 50% at 50% 52%, rgba(201,169,110,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Top rule */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-[#0E0E18]" />

      {/* Main content — fully in-flow, no conflicting absolutes */}
      <div className="camp-text-block relative z-10 text-center px-8 md:px-16 max-w-6xl w-full">

        {/* Section label — inline, not absolute */}
        <p className="camp-sub text-[#C9A96E] text-[10px] tracking-[0.5em] uppercase mb-14">
          04 / Campaign — SS26
        </p>

        {/* Giant stacked words */}
        <div className="mb-10 md:mb-14">
          {['BORN', 'FOR', 'THIS'].map((word, i) => (
            <div key={i} className="overflow-hidden leading-[0.88]">
              <span
                className={`camp-word font-display block tracking-[0.04em] ${
                  i === 1 ? 'text-[#C9A96E]' : 'text-[#F2EDE4]'
                }`}
                style={{ fontSize: 'clamp(80px, 18vw, 220px)' }}
              >
                {word}
              </span>
            </div>
          ))}
        </div>

        {/* Sub-label */}
        <p className="camp-sub text-[#3A3A46] text-[11px] tracking-[0.5em] uppercase mb-12">
          Available Now — Limited Quantities
        </p>

        {/* CTAs */}
        <div className="camp-cta flex flex-col sm:flex-row items-center justify-center gap-5">
          <button className="px-10 py-4 bg-[#C9A96E] text-[#06060A] text-xs tracking-[0.35em] uppercase font-medium hover:bg-[#D4B47A] transition-colors duration-300">
            Shop The Collection
          </button>
          <button className="flex items-center gap-3 text-[#3A3A46] text-[10px] tracking-[0.35em] uppercase hover:text-[#F2EDE4] transition-colors duration-300">
            <span className="w-8 h-[1px] bg-current" />
            Explore SS26
          </button>
        </div>

      </div>
    </section>
  )
}
