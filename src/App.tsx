import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { motion, useScroll, useTransform } from 'motion/react'
import Page1 from './containers/Page1/page1.container'
import Page2 from './containers/Page2/page2-container'
import Page3 from './containers/Page3/page3.container'
import Page4 from './containers/Page4/page4.container'

function App() {
  // Lenis Smooth Scrolling
  useEffect(() => {
    const lenis = new Lenis()
    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)
  }, [])

  //viewport tracker
  const [width, setWidth] = useState(window.innerWidth)
  const [parallax, setParallax] = useState<boolean>(false)
  useEffect(() => {
    const resize = () => setWidth(window.innerWidth)
    addEventListener("resize", resize);
    (() => width >= 800 ? setParallax(true) : setParallax(false)) ();
    console.log(width, parallax)
    return () => removeEventListener("resize", resize)
  }, [width])

  // background parallax
  const { scrollY } = useScroll()
  const backgroundY = useTransform(scrollY, [0, 3000], [0, parallax ? -750 : 0])
  
  return (
    <div>
      <motion.div className='fixed top-0 left-0 bg-[url(/dotted.png)] w-full h-[200vh]' style={{y: backgroundY}}></motion.div>
      <div className='bg-[url(/noise.png)] fixed z-[100] w-full h-full pointer-events-none'></div>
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
