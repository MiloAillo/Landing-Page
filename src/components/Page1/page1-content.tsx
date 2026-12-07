import { motion, MotionValue } from 'motion/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { Ref } from 'react'
import { faGithub, faGithubSquare, faInstagramSquare, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'

interface Page1ContentInterface {
    card: MotionValue<string>
    ref: Ref<HTMLDivElement> | undefined
}

function Page1Content({card, ref}: Page1ContentInterface) {
    return (
        <motion.div className='relative flex flex-row gap-[50px] items-center mx-[25px]' ref={ref} style={{y: card}}>
          <div className='w-[350px] h-[480px] bg-[#40444C] p-[20px] box-border rounded-[15px] flex flex-col items-center gap-[17px] text-[#F7F7F7] max-[800px]:hidden'>
            <div className='w-full h-[310px] bg-[#F7F7F7] rounded-[10px] bg-[url(/LeeHooni.jpg)] bg-center bg-no-repeat bg-cover'></div>
            <div className='font-alata flex flex-col w-full items-center -mt-[5px] gap-[5px]'>
              <p className='text-[32px] font-normal'>Mischiko Moe</p>
              <p className='text-[14px] font-normal'>ID: 14152089147085185</p>
            </div>
            <div className='bg-[url(/barcode.png)] w-[262px] h-[30px]'></div>
          </div>
          <div className='max-w-[480px] font-bahnschrift flex flex-col gap-[40px]'>
            <div className='flex flex-col gap-[10px]'>
              <div>
                <p className='text-[clamp(18px,3vw,24px)] font-light text-[rgba(0,0,0,0.71)]'>Hello, my name is</p>
                <p className='text-[clamp(32px,6vw,64px)] font-semibold md:leading-20 text-black'>Faris Kahlil Haidar</p>
              </div>
              <p className='text-[clamp(24px,3vw,32px)] [font-weight:350] text-black'>A software engineer aiming to be a fullstack developer.</p>
            </div>
            <div className='flex flex-col gap-[7.5px]'>
              <p className='text-[clamp(18px,3vw,24px)] [font-weight:350] text-[rgba(44,44,44,0.85)]'>See more about me</p>
              <div className='flex flex-col gap-[5px]'>
                {/* <div className='w-[clamp(26px,3vw,35px)] h-[clamp(26px,3vw,35px)] opacity-[0.85] bg-[url(/email.png)] bg-contain bg-no-repeat bg-center'></div> */}
                <a className='flex flex-row items-center gap-[10px]' href='https://github.com/MiloAillo'>
                  <FontAwesomeIcon icon={faGithubSquare} className='text-4xl opacity-[0.80]' />
                  <p className='text-[clamp(16px,3vw,20px)] [font-weight:350] text-[rgba(44,44,44,0.85)]'>MiloAillo</p>
                </a>
                <a className='flex flex-row items-center gap-[10px]' href='https://www.instagram.com/miloukato'>
                  <FontAwesomeIcon icon={faInstagramSquare} className='text-4xl opacity-[0.80]'  />
                  <p className='text-[clamp(16px,3vw,20px)] [font-weight:350] text-[rgba(44,44,44,0.85)]'>Instagram</p>
                </a>
                <a className='flex flex-row items-center gap-[10px]' href='https://www.linkedin.com/in/faris-kahlil-haidar-7bb35031b/'>
                  <FontAwesomeIcon icon={faLinkedin} className='text-4xl opacity-[0.80]' />
                  <p className='text-[clamp(16px,3vw,20px)] [font-weight:350] text-[rgba(44,44,44,0.85)]'>Faris Kahlil Haidar</p>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
    )
}

export default Page1Content
