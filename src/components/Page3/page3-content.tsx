import { motion } from "motion/react"
import Item from "./project-item"
import { MotionValue } from "motion/react"

interface Page3ContentProps {
  card: MotionValue<string>
  parallax: boolean
}

function Page3Content({ card, parallax }: Page3ContentProps) {
    return (
        <motion.div className="flex flex-col gap-5 md:gap-[50px]" style={{ y: card }}>
            <div className="flex flex-col items-center font-bahnschrift">
                <p className="text-[clamp(20px,3vw,24px)] font-light text-[rgba(0,0,0,0.71)] -mb-2">This is my</p>
                <p className='text-[clamp(40px,6vw,64px)] font-semibold text-[#2C2C2C]'>Featured Projects</p>
            </div>
            <div className={parallax
                ? "flex flex-wrap gap-[50px] justify-center"
                : "flex flex-wrap gap-[20px] justify-center"}>
            {/* <Item parallax={parallax} image="parallax.webp" tittle="Learn Parallax" desc="Me Learning to Implement Parallax Effect." tag={["React", "React Spring"]} github="https://github.com/MiloAillo/Learn-parallax" live="https://learn-parallax-two.vercel.app"/>
            <Item parallax={parallax}  image="citylocator.webp" tittle="City Locator" desc="Search a location complete with detail such as the country, state, latitude, and longitude." tag={["Javascript", "OpenWeatherAPI", "Vanilla"]} github="https://github.com/MiloAillo/City-Locator" live="https://city-locator.vercel.app" />
            <Item parallax={parallax} tittle="NestJS RestAPI Project" desc="My personal backend RestAPI project using NestJS and Prisma ORM. My goal here is to create a web app with everything i learned." tag={["NestJS", "Typescript", "Prisma"]} github="https://github.com/MiloAillo/NestJS-RestAPI-Project"/>
            <Item parallax={parallax} image="geneight.webp" tittle="GenEight" desc="School Grade 10 Project Based Learning." tag={["Javascript", "ExpressJS", "Fullstack"]} github="https://github.com/MiloAillo/GenEight"/> */}
                <Item parallax={parallax} tittle="AutoForward" desc="Intelligent Bot that watches your chats and routes what matters: forwarded, summarized, or skipped, automatically." tag={['automation', 'QoL', 'AI']} source="https://github.com/MiloAillo/AutoForward" image="autoforward.png" live="https://autoforward-demo.milo.web.id" />
                <Item parallax={parallax} tittle="Discord Status Lyrics" desc="Extensible cross-runtime framework designed to synchronize currently played music lyrics directly to your Discord status." tag={['discord', 'rich-presence']} source="https://github.com/MiloAillo/Discord-Status-Lyrics-Framework" image="lyrics.png" />
                <Item parallax={parallax} tittle="Showdown" desc="Roblox experience i created to learn scripting in Roblox Studio using Luau." tag={['prototype', 'Roblox', 'game']} live="https://www.roblox.com/share?code=d68d7d0dd5a04244a42e4c5225e23bae&type=ExperienceDetails&stamp=1796739412989" image="showdown.png" />
                <Item parallax={parallax} tittle="MyFinance" desc="Digital financial manager solution to track incomes and expenses with built-in report and insight." tag={['finance', 'money']} image="myfinance.png" source="https://github.com/MiloAillo/MyFinance" live="https://myfinance.milo.web.id/" />
                <Item parallax={parallax} tittle="RNN Model" source="https://github.com/MiloAillo/Character-Level-Language-Model" desc="A neural network (RNN) model from scratch i wrote that can output gibberish sentence." tag={['machine learning', 'AI', 'math']} image="rnn.png" />
            </div>
        </motion.div>
    )
}

export default Page3Content
