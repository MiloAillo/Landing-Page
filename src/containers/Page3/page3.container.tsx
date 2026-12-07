import { MotionValue } from "motion"
import { useScroll, useTransform } from "motion/react"
import Page1Waves from "../../components/Page1/page1-waves"
import Page3Content from "../../components/Page3/page3-content"
import { useRef } from "react"

interface mainInterface {
    parallax: boolean
}

function Page3({ parallax }: mainInterface) {
    const ref1 = useRef(null)
    const ref2 = useRef(null)
    const { scrollYProgress: scrollYProgress1 } = useScroll({
        target: ref1,
        offset: ["start start", "end end"]
    })
    const { scrollYProgress: scrollYProgress2 } = useScroll({
        target: ref2,
        offset: ["start start", "start end"]
    })
    const layer1: MotionValue<string> = useTransform(scrollYProgress1, [0, 1], ["0vh", "0vh"])
    const layer2: MotionValue<string> = useTransform(scrollYProgress1, [0, 1], ["0vh", parallax ? "7vh" : "0vh"])
    const layer3: MotionValue<string> = useTransform(scrollYProgress1, [0, 1], ["0vh", parallax ? "10vh" : "0vh"])
    const card: MotionValue<string> = useTransform(scrollYProgress2, [0, 1], ["0vh", parallax ? "-20vh" : "0vh"])

    return (
        <div className="w-full relative z-0">
            <div ref={ref1} className="rotate-180 relative h-[151px] z-[1]">
                <Page1Waves layer1={layer1} layer2={layer2} layer3={layer3} />
            </div>
            <div className={parallax ? "" : "mt-[20px]"} ref={ref2}>
            <Page3Content parallax={parallax} card={card}/>
            </div>
        </div>
    )
}

export default Page3
