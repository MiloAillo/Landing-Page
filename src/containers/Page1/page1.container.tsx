import { motion, useScroll, useTransform, MotionValue } from 'motion/react'
import Page1Content from '../../components/Page1/page1-content'
import Page1Waves from '../../components/Page1/page1-waves'
import { Component, lazy, Suspense, useRef, type ReactNode } from 'react'

const Idcard = lazy(() => import('@/Idcard/Idcard'))

class IdcardErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    return this.state.hasError ? null : this.props.children
  }
}

  interface mainInterface{
    parallax: boolean
  }

const DESKTOP_CAMERA_POSITION: [number, number, number] = [3, -7, 8]
const MOBILE_CAMERA_POSITION: [number, number, number] = [0, -8.7, 12.01]

function Page1({ parallax }: mainInterface) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  })
  const { scrollYProgress: scrollYProgress2 } = useScroll({
    offset: ["start start", "end end"]
  })
  const card: MotionValue<string> = useTransform(scrollYProgress2, [0, 1], ["0vh", parallax ? "50vh" : "0vh"]) // Temp (50vh original)
  const layer1: MotionValue<string> = useTransform(scrollYProgress, [0, 1], ["0vh", "0vh"])
  const layer2: MotionValue<string> = useTransform(scrollYProgress, [0, 1], ["0vh", parallax ? "13vh" : "0vh"])
  const layer3: MotionValue<string> = useTransform(scrollYProgress, [0, 1], ["0vh", parallax ? "15vh" : "0vh"])

  return (
    <div className={parallax
      ? 'relative h-screen max-h-[750px] min-h-[750px] w-screen flex justify-center items-center gap-[10px] flex-wrap'
      : 'relative w-screen flex flex-col items-center'}>
        <motion.div className='absolute inset-0' style={{ y: card }}>
          <IdcardErrorBoundary>
            <Suspense fallback={null}>
              <Idcard
                cameraPosition={parallax ? DESKTOP_CAMERA_POSITION : MOBILE_CAMERA_POSITION}
                className='h-full w-full'
              />
            </Suspense>
          </IdcardErrorBoundary>
        </motion.div>
        <div className='h-190 min-[800px]:h-auto flex items-end min-[800px]:mb-6'>
          <Page1Content card={card} />
        </div>
        <div ref={ref} className={parallax
          ? "absolute z-0 h-screen w-screen max-h-[750px] min-h-[750px] pointer-events-none"
          : "relative h-[150px] w-screen"}>
          <Page1Waves layer1={layer1} layer2={layer2} layer3={layer3} />
        </div>
    </div>
  )
}

export default Page1
