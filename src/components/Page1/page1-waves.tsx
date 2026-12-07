import { motion, MotionValue } from "motion/react"

interface Page1Waves {
    layer1: MotionValue<string>
    layer2: MotionValue<string>
    layer3: MotionValue<string>
}

function Page1Waves({layer1, layer2, layer3}: Page1Waves) {
    return (
        <div>
        <motion.div className='bg-[url(/Vector-1.svg)] bg-repeat-x w-full h-[110.33px] bottom-0 left-0 absolute z-[10] drop-shadow-[0px_-0.5px_0.5px_#2C2C2C]' style={{y: layer1}}></motion.div>
        <motion.div className='bg-[url(/Vector-2.svg)] bg-repeat-x w-full h-[145px] bottom-0 left-0 absolute z-[9] drop-shadow-[0px_-0.5px_0.6px_#929AAB]' style={{y: layer2}}></motion.div>
        <motion.div className='bg-[url(/Vector.svg)] bg-repeat-x w-full h-[150px] bottom-0 left-0 absolute z-[8] drop-shadow-[0px_-0.5px_0.7px_#EEEEEE]' style={{y: layer3}}></motion.div>
        </div>
    )
}

export default Page1Waves
