import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { motion, useScroll, useTransform } from 'motion/react'
import Page1 from './containers/Page1/page1.container'
import Page2 from './containers/Page2/page2-container'
import Page3 from './containers/Page3/page3.container'
import Page4 from './containers/Page4/page4.container'

function App() {
  const [parallax, setParallax] = useState(() => window.matchMedia("(min-width: 800px)").matches)

  // Lenis Smooth Scrolling
  useEffect(() => {
    const lenis = new Lenis()
    let rafId = 0
    const raf = (time: number) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  // Desktop breakpoint used by the page layouts (matches LAYOUT_BREAKPOINT)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 800px)")
    const update = () => setParallax(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  // background parallax
  const { scrollY } = useScroll()
  const backgroundY = useTransform(scrollY, [0, 3000], [0, parallax ? -750 : 0])
  
  return (
    <div>
      <motion.div className='fixed top-0 left-0 bg-[url(/dotted.png)] w-full h-[200vh]' style={{y: backgroundY}}></motion.div>
      <div
        className='fixed inset-0 z-[100] pointer-events-none opacity-[0.5] mix-blend-soft-light'
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
        }}
      ></div>
      <div>
        <Page1 parallax={parallax} />
        <Page2 parallax={parallax}/>
        <Page3 parallax={parallax}/>
        <Page4 parallax={parallax}/>
        {/* <Ender /> */}
        <div className='relative flex justify-center w-full h-[100px] bg-[#2C2C2C] z-[1] text-center leading-[165px] overflow-y-hidden -mt-15 md:-mt-[100px] text-[rgba(255,255,255,0.781)] font-light text-xs md:text-base'>
            <p>&copy; 2025-2026 Faris Kahlil Haidar. All Rights Reserved.</p>
            <div className='h-px w-[10px]'> </div>
        </div>
      </div>
    </div>
  )
}

export default App
