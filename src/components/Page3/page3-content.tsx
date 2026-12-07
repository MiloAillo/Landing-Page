import { motion } from "motion/react"
import Item from "./project-item"
import { MotionValue } from "motion/react"

interface Page3ContentProps {
  card: MotionValue<string>
  parallax: boolean
}

function Page3Content({ card, parallax }: Page3ContentProps) {
    return (
        <motion.div className="flex flex-col gap-[50px]" style={{ y: card }}>
            <div className="flex flex-col items-center font-bahnschrift">
                <p className="text-[clamp(18px,3vw,24px)] font-light text-[rgba(0,0,0,0.71)]">This is my</p>
                <p className={parallax
                    ? "text-[clamp(32px,6vw,64px)] font-normal text-[#2C2C2C]"
                    : "text-[clamp(32px,6vw,64px)] font-medium text-[#2C2C2C]"}>Projects</p>
            </div>
            <div className={parallax
                ? "flex flex-wrap gap-[50px] justify-center"
                : "flex flex-wrap gap-[20px] justify-center"}>
            <Item parallax={parallax} image="parallax.png" tittle="Learn Parallax" desc="Me Learning to Implement Parallax Effect." tag={["React", "React Spring"]} github="https://github.com/MiloAillo/Learn-parallax" live="https://learn-parallax-two.vercel.app"/>
            <Item parallax={parallax}  image="citylocator.png" tittle="City Locator" desc="Search a location complete with detail such as the country, state, latitude, and longitude." tag={["Javascript", "OpenWeatherAPI", "Vanilla"]} github="https://github.com/MiloAillo/City-Locator" live="https://city-locator.vercel.app" />
            <Item parallax={parallax} tittle="NestJS RestAPI Project" desc="My personal backend RestAPI project using NestJS and Prisma ORM. My goal here is to create a web app with everything i learned." tag={["NestJS", "Typescript", "Prisma"]} github="https://github.com/MiloAillo/NestJS-RestAPI-Project"/>
            <Item parallax={parallax} image="geneight.png" tittle="GenEight" desc="School Grade 10 Project Based Learning." tag={["Javascript", "ExpressJS", "Fullstack"]} github="https://github.com/MiloAillo/GenEight"/>
            </div>
        </motion.div>
    )
}

export default Page3Content
