import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const NAV_LINKS = ['Collection', 'Technology', 'Story', 'Journal']

export function Navbar() {
  const navRef = useRef<HTMLElement>(null)

  // Hidden on load — reveals as user scrolls into the hero
  useLayoutEffect(() => {
    const nav = navRef.current
    if (!nav) return
    gsap.set(nav, { opacity: 0, y: -16 })

    const st = ScrollTrigger.create({
      animation: gsap.to(nav, { opacity: 1, y: 0, ease: 'power2.out' }),
      start: 50,    // fires after 50px of scroll
      end: 320,     // fully visible by 320px
      scrub: 1.2,
    })
    return () => st.kill()
  }, [])

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 md:px-12 py-6"
    >
      <span className="font-display text-2xl tracking-[0.2em] text-[#F2EDE4]">
        JOURNEY
      </span>

      <ul className="hidden md:flex items-center gap-10">
        {NAV_LINKS.map((link) => (
          <li key={link}>
            <a
              href="#"
              className="text-[#6A6460] text-xs tracking-[0.25em] uppercase hover:text-[#F2EDE4] transition-colors duration-300"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>

      <button className="text-[#6A6460] text-xs tracking-[0.25em] uppercase hover:text-[#F2EDE4] transition-colors duration-300">
        Cart (0)
      </button>
    </nav>
  )
}
