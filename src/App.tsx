import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { SectionAnatomy } from './components/SectionAnatomy'
import { SectionFeatures } from './components/SectionFeatures'
import { SectionCollection } from './components/SectionCollection'
import { Footer } from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    })

    lenis.on('scroll', ScrollTrigger.update)

    const ticker = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(ticker)
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
      gsap.ticker.remove(ticker)
    }
  }, [])

  return (
    <div className="bg-[#06060A]">
      <Navbar />
      <Hero />
      <SectionAnatomy />
      <SectionFeatures />
      <SectionCollection />
      <Footer />
    </div>
  )
}
