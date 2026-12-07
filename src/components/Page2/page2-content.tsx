import { useEffect, useRef, useState } from "react"
import { motion, AnimatePresence, LayoutGroup } from "motion/react"
import Item from "./tech-item"

interface Page2ContentInterface {
    selectedTech: "Languages" | "Frameworks" | "Tools" | "Databases"
    toLanguages:  () => void
    toFrameworks: () => void
    toTools: () => void
    toDatabases: () => void
    parallax: boolean
}

const TECH_ITEMS: Record<Page2ContentInterface["selectedTech"], Array<{ lowercaseName: string; name: string; image: string; desc: string }>> = {
    Languages: [
        { lowercaseName: "clickme", name: "Click Me", image: ".png", desc: "To see my description. Try the other too!" },
        { lowercaseName: "javascript", name: "Javascript", image: "javascript.png", desc: "The language i used since the beginning of my journey" },
        { lowercaseName: "typescript", name: "Typescript", image: "typescript.png", desc: "Supercharged Javascript i use to avoid production bugs nightmare" },
        { lowercaseName: "php", name: "PHP", image: "php.png", desc: "A language i had to learn to use Laravel" },
    ],
    Frameworks: [
        { lowercaseName: "react", name: "React", image: "react.png", desc: "My number one frontend library" },
        { lowercaseName: "nestjs", name: "NestJS", image: "nestjs.png", desc: "A robust and scalable backend framework i have used" },
        { lowercaseName: "expressjs", name: "ExpressJS", image: "express.png", desc: "A lightweight and fast backend framework i sometimes use" },
        { lowercaseName: "laravel", name: "Laravel", image: "Laravel.png", desc: "Goated all in one backend" },
        { lowercaseName: "tailwind", name: "Tailwind", image: "Tailwind.png", desc: "No separate CSS files anymore yay" },
    ],
    Tools: [
        { lowercaseName: "vercel", name: "Vercel", image: "vercel.png", desc: "My way to go for deploying serverless projects" },
        { lowercaseName: "figma", name: "Figma", image: "figma.png", desc: "A place for me to brainstorm a sleek UI design" },
        { lowercaseName: "postman", name: "Postman", image: "postman.png", desc: "tool to help me test APIs" },
    ],
    Databases: [
        { lowercaseName: "mysql", name: "MySQL", image: "mysql.png", desc: "Relational database management system i always use" },
    ],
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

function Page2Content({ selectedTech, toLanguages, toFrameworks, toTools, toDatabases, parallax }: Page2ContentInterface) {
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
                <p className='text-[clamp(40px,6vw,64px)] font-medium text-[#F7F7F7]'>Tech Stacks</p>
            </div>
            <div ref={scrollRef} className="w-full overflow-x-auto [scrollbar-width:none] [mask-image:linear-gradient(to_right,transparent,black_20px,black_calc(100%-20px),transparent)]">
                <div className="mx-auto flex w-max flex-row gap-[15px] px-[20px]">
                    <button ref={(el) => { buttonRefs.current["Languages"] = el }} className={`${buttonBase} ${buttonPadding} ${selectedTech === "Languages" ? buttonSelected : buttonIdle}`} onClick={selectTab(toLanguages)}>Languages</button>
                    <button ref={(el) => { buttonRefs.current["Frameworks"] = el }} className={`${buttonBase} ${buttonPadding} ${selectedTech === "Frameworks" ? buttonSelected : buttonIdle}`} onClick={selectTab(toFrameworks)}>Frameworks & Libraries</button>
                    <button ref={(el) => { buttonRefs.current["Tools"] = el }} className={`${buttonBase} ${buttonPadding} ${selectedTech === "Tools" ? buttonSelected : buttonIdle}`} onClick={selectTab(toTools)}>Tools</button>
                    <button ref={(el) => { buttonRefs.current["Databases"] = el }} className={`${buttonBase} ${buttonPadding} ${selectedTech === "Databases" ? buttonSelected : buttonIdle}`} onClick={selectTab(toDatabases)}>Databases</button>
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
