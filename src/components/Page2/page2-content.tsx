import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence, LayoutGroup } from "motion/react"
import Item from "./tech-item"

export type TechCategory = "Web Development" | "Game Development" | "Creative Design" | "Infrastructure" | "Environment"

interface Page2ContentInterface {
    selectedTech: TechCategory
    toWebDevelopment: () => void
    toGameDevelopment: () => void
    toCreativeDesign: () => void
    toInfrastructure: () => void
    toEnvironment: () => void
    parallax: boolean
}

const TECH_ITEMS: Record<TechCategory, Array<{ lowercaseName: string; name: string; image?: string; desc: string }>> = {
    // Languages: [
    //     { lowercaseName: "clickme", name: "Click Me", desc: "To see my description. Try the other too!" },
    //     { lowercaseName: "javascript", name: "Javascript", image: "javascript.webp", desc: "The language i used since the beginning of my journey" },
    //     { lowercaseName: "typescript", name: "Typescript", image: "typescript.webp", desc: "Supercharged Javascript i use to avoid production bugs nightmare" },
    //     { lowercaseName: "php", name: "PHP", image: "php.webp", desc: "A language i had to learn to use Laravel" },
    // ],
    // Frameworks: [
    //     { lowercaseName: "react", name: "React", image: "react.webp", desc: "My number one frontend library" },
    //     { lowercaseName: "nestjs", name: "NestJS", image: "nestjs.webp", desc: "A robust and scalable backend framework i have used" },
    //     { lowercaseName: "expressjs", name: "ExpressJS", image: "express.webp", desc: "A lightweight and fast backend framework i sometimes use" },
    //     { lowercaseName: "laravel", name: "Laravel", image: "laravel.webp", desc: "Goated all in one backend" },
    //     { lowercaseName: "tailwind", name: "Tailwind", image: "tailwind.webp", desc: "No separate CSS files anymore yay" },
    // ],
    // Tools: [
    //     { lowercaseName: "vercel", name: "Vercel", image: "vercel.webp", desc: "My way to go for deploying serverless projects" },
    //     { lowercaseName: "figma", name: "Figma", image: "figma.webp", desc: "A place for me to brainstorm a sleek UI design" },
    //     { lowercaseName: "postman", name: "Postman", image: "postman.webp", desc: "tool to help me test APIs" },
    // ],
    // Databases: [
    //     { lowercaseName: "mysql", name: "MySQL", image: "mysql.webp", desc: "Relational database management system i always use" },
    // ],  

    "Web Development": [
        { lowercaseName: "clickme", name: "Click Me", desc: "To see my description. Try the others too!" },
        { lowercaseName: "typescript", name: "Typescript", image: "typescript.svg", desc: "My main language for fast prototyping and real production web apps" },
        { lowercaseName: "python", name: "Python", image: "python.svg", desc: "A language i use for AI/ML-related research and web products" },
        { lowercaseName: "react", name: "React", image: "react.svg", desc: "My go-to library for building UIs with Typescript" },
        { lowercaseName: "expressjs", name: "ExpressJS", image: "express.svg", desc: "A lightweight framework i use for fast prototyping backend servers" },
        { lowercaseName: "nestjs", name: "NestJS", image: "nestjs.svg", desc: "A backend framework i use for production-grade products" },
        { lowercaseName: "prisma", name: "Prisma", image: "prisma.svg", desc: "A modern ORM i always use for faster development" },
        { lowercaseName: "mysql", name: "MySQL", image: "mysql.svg", desc: "A relational database management system i use" },
        { lowercaseName: "chromadb", name: "ChromaDB", image: "chromadb.svg", desc: "A vector database i use to store vector embeddings for AI-powered products" },
    ],
    "Game Development": [
        { lowercaseName: "robloxstudio", name: "Roblox Studio", image: "robloxstudio.svg", desc: "The app that i often use to create game prototypes for fun" },
        { lowercaseName: "luau", name: "Luau", image: "luau.svg", desc: "A language i use to create games inside Roblox Studio" },
        { lowercaseName: "unity", name: "Unity", image: "unity.svg", desc: "The app that i have used to create games" },
        { lowercaseName: "csharp", name: "C#", image: "csharp.svg", desc: "A language that i have used to create games inside Unity" },
    ],
    "Creative Design": [
        { lowercaseName: "figma", name: "Figma", image: "figma.svg", desc: "The tool i use to design web interfaces and other creative work" },
        { lowercaseName: "miro", name: "Miro", image: "miro.svg", desc: "My go-to web tool to collaborate on system design" },
        { lowercaseName: "canva", name: "Canva", image: "canva.svg", desc: "An all-rounder tool i use for general creative work" },
        { lowercaseName: "ibispaint", name: "Ibis Paint", image: "ibispaint.png", desc: "The tool i use for editing and manipulating images precisely" },
        { lowercaseName: "lightroom", name: "LightRoom", image: "lightroom.svg", desc: "A special app i use to edit and fix image lighting and color" },
    ],
    "Infrastructure": [
        { lowercaseName: "thinkcentre", name: "Lenovo ThinkCentre", image: "thinkcentre.svg", desc: "My primary device that sits online 24/7 for AI agents, web servers, and cloud storage." },
        { lowercaseName: "pi", name: "Raspberry Pi", image: "pi.svg", desc: "My secondary device, used mainly for prototyping apps with hardware module support" },
        { lowercaseName: "zerotier", name: "ZeroTier", image: "zerotier.svg", desc: "A service that gives me a virtual network so i can access my devices anywhere" },
        { lowercaseName: "cloudflare", name: "Cloudflare", image: "cloudflare.svg", desc: "A service i use to serve self-hosted apps to the open internet securely" },
        { lowercaseName: "domainesia", name: "DomaiNesia", image: "domainesia.png", desc: "The service i bought my domain from" },
    ],
    "Environment": [
        { lowercaseName: "windows", name: "Windows", image: "windows.svg", desc: "My day-to-day OS on desktop" },
        { lowercaseName: "debian", name: "Debian", image: "debian.svg", desc: "My primary OS on all of my servers" },
        { lowercaseName: "vscode", name: "VS Code", image: "vscode.svg", desc: "My go-to code editor everywhere" },
        { lowercaseName: "opencode", name: "OpenCode", image: "opencode.svg", desc: "My primary coding agent for supervised vibe coding" },
        { lowercaseName: "hermes", name: "Hermes Agent", image: "hermes.svg", desc: "My secondary coding agent with a Discord gateway for task handoff" },
    ]
}

const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05 } },
    exit: { transition: { staggerChildren: 0.05 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: -10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.2 } },
    exit: { opacity: 0, y: 10, transition: { duration: 0.15 } },
}

function Page2Content({ selectedTech, toWebDevelopment, toGameDevelopment, toCreativeDesign, toInfrastructure, toEnvironment, parallax }: Page2ContentInterface) {
    const scrollRef = useRef<HTMLDivElement>(null)
    const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({})
    const hasMounted = useRef(false)
    const contentRef = useRef<HTMLDivElement>(null)
    const [contentHeight, setContentHeight] = useState<number | "auto">("auto")
    const [expandedTechName, setExpandedTechName] = useState<string | null>(null)

    const items = TECH_ITEMS[selectedTech]
    const selectTab = (fn: () => void) => () => {
        setExpandedTechName(null)
        fn()
    }

    useEffect(() => {
        const el = contentRef.current
        if (!el) return
        const ro = new ResizeObserver(() => {
            setContentHeight(el.offsetHeight)
        })
        ro.observe(el)
        return () => ro.disconnect()
    }, [])

    useEffect(() => {
        if (!hasMounted.current) {
            hasMounted.current = true
            return
        }
        const container = scrollRef.current
        const button = buttonRefs.current[selectedTech]
        if (!container || !button) return

        const containerRect = container.getBoundingClientRect()
        const buttonRect = button.getBoundingClientRect()
        const rawLeft = container.scrollLeft + (buttonRect.left - containerRect.left) - (container.clientWidth - buttonRect.width) / 2
        const maxLeft = Math.max(0, container.scrollWidth - container.clientWidth)
        const targetLeft = Math.max(0, Math.min(maxLeft, rawLeft))
        container.scrollTo({ left: targetLeft, behavior: "smooth" })
    }, [selectedTech])

    const buttonBase = "transition-all w-auto shrink-0 h-[37px] rounded-[15px] font-alata font-normal leading-[37px] text-lg flex items-center box-content"
    const buttonSelected = "bg-[#2C2C2C] text-[#F7F7F7] border-2 border-[#F7F7F7]"
    const buttonIdle = "bg-[#F7F7F7] text-[#2C2C2C] border-0"
    const buttonPadding = parallax ? "px-[30px] py-[3px]" : "px-[15px] py-[2px]"

    return (
        <div className={parallax
            ? "pb-[50px] flex flex-col items-center gap-[50px] z-[100]"
            : "-mt-[10px] flex flex-col items-center gap-[25px]"}>
            <div className="flex flex-col items-center font-bahnschrift">
                <p className="text-[clamp(20px,3vw,24px)] font-light text-[rgba(238,238,238,0.71)]">This is my</p>
                <p className='text-[clamp(40px,6vw,64px)] font-medium text-[#F7F7F7]'>Arsenal</p>
            </div>
            <div ref={scrollRef} className="w-full overflow-x-auto [scrollbar-width:none] [mask-image:linear-gradient(to_right,transparent,black_20px,black_calc(100%-20px),transparent)]">
                <div className="mx-auto flex w-max flex-row gap-[15px] px-[20px]">
                    <button ref={(el) => { buttonRefs.current["Web Development"] = el }} className={`${buttonBase} ${buttonPadding} ${selectedTech === "Web Development" ? buttonSelected : buttonIdle}`} onClick={selectTab(toWebDevelopment)}>Web Development</button>
                    <button ref={(el) => { buttonRefs.current["Game Development"] = el }} className={`${buttonBase} ${buttonPadding} ${selectedTech === "Game Development" ? buttonSelected : buttonIdle}`} onClick={selectTab(toGameDevelopment)}>Game Development</button>
                    <button ref={(el) => { buttonRefs.current["Creative Design"] = el }} className={`${buttonBase} ${buttonPadding} ${selectedTech === "Creative Design" ? buttonSelected : buttonIdle}`} onClick={selectTab(toCreativeDesign)}>Creative Design</button>
                    <button ref={(el) => { buttonRefs.current["Infrastructure"] = el }} className={`${buttonBase} ${buttonPadding} ${selectedTech === "Infrastructure" ? buttonSelected : buttonIdle}`} onClick={selectTab(toInfrastructure)}>Infrastructure</button>
                    <button ref={(el) => { buttonRefs.current["Environment"] = el }} className={`${buttonBase} ${buttonPadding} ${selectedTech === "Environment" ? buttonSelected : buttonIdle}`} onClick={selectTab(toEnvironment)}>Environment</button>
                </div>
            </div>
            <motion.div
                initial={false}
                animate={{ height: contentHeight }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="w-[90%] overflow-hidden mb-1"
            >
                <div ref={contentRef} className="flex justify-center w-full py-[10px]">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={selectedTech}
                            variants={containerVariants}
                            initial="hidden"
                            animate="show"
                            exit="exit"
                            className="flex flex-wrap gap-y-[20px] gap-x-[35px] justify-center w-full"
                        >
                            <LayoutGroup>
                                {items.map((item) => {
                                    const isExpanded = !parallax && expandedTechName === item.lowercaseName
                                    return (
                                        <motion.div
                                            key={item.lowercaseName}
                                            variants={itemVariants}
                                            layout
                                            transition={{ layout: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }}
                                            className={`${isExpanded ? "w-full max-w-[420px]" : undefined} ${item.lowercaseName === "clickme" ? "md:hidden " : ""}`}
                                        >
                                            <Item
                                                name={item.name}
                                                image={item.image}
                                                desc={item.desc}
                                                parallax={parallax}
                                                isExpanded={isExpanded}
                                                onToggle={() => setExpandedTechName((prev) => prev === item.lowercaseName ? null : item.lowercaseName)}
                                            />
                                        </motion.div>
                                    )
                                })}
                            </LayoutGroup>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    )
}

export default Page2Content
