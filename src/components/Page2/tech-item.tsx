import { AnimatePresence, motion } from "motion/react"

interface ItemInterface {
    image: string
    name: string
    desc: string
    parallax: boolean
    isExpanded?: boolean
    onToggle?: () => void
}

const layoutTransition = { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }

function Item({ image, name, desc, parallax, isExpanded = false, onToggle }: ItemInterface) {
    if (parallax) {
        return (
            <div className="flex flex-row items-center gap-[20px]">
                <div className="w-[clamp(70px,3vw,100px)] h-[clamp(70px,3vw,100px)] p-[15px] shrink-0 flex justify-center items-center bg-[#F7F7F7] rounded-[5px] box-content">
                    <div
                        style={{
                            background: `url(/items/${image})`,
                            width: "100%",
                            height: "100%",
                            backgroundPosition: "center",
                            backgroundSize: "contain",
                            backgroundRepeat: "no-repeat",
                        }}
                    ></div>
                </div>
                <div className="flex flex-col font-bahnschrift gap-[5px]">
                    <p className="text-[clamp(20px,3vw,32px)] font-normal text-[#F7F7F7]">{name}</p>
                    <p className="text-[clamp(16px,3vw,20px)] [font-weight:350] text-[#F7F7F7] w-[300px]">{desc}</p>
                </div>
            </div>
        )
    }

    return (
        <motion.button
            type="button"
            layout
            transition={{ layout: layoutTransition }}
            onClick={onToggle}
            aria-expanded={isExpanded}
            className={`cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F7F7] rounded-[6px] flex items-center active:scale-[0.98] ${
                isExpanded
                    ? "w-full flex-row gap-[20px] text-left"
                    : "flex-col gap-[5px] text-center"
            }`}
        >
            <motion.div
                layout="position"
                transition={{ layout: layoutTransition }}
                className="w-[clamp(70px,3vw,100px)] h-[clamp(70px,3vw,100px)] p-[15px] shrink-0 flex justify-center items-center bg-[#F7F7F7] rounded-[5px] box-content"
            >
                <div
                    style={{
                        background: `url(/items/${image})`,
                        width: "100%",
                        height: "100%",
                        backgroundPosition: "center",
                        backgroundSize: "contain",
                        backgroundRepeat: "no-repeat",
                    }}
                ></div>
            </motion.div>
            <motion.div
                layout="position"
                transition={{ layout: layoutTransition }}
                className={`flex flex-col font-bahnschrift gap-[5px] ${isExpanded ? "flex-1 min-w-0" : ""}`}
            >
                <p className="text-[clamp(20px,3vw,32px)] font-semibold text-[#F7F7F7]">{name}</p>
                <AnimatePresence mode="popLayout" initial={false}>
                    {isExpanded && (
                        <motion.p
                            key="desc"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            className="text-[clamp(16px,3vw,20px)] [font-weight:350] text-[#F7F7F7]"
                        >
                            {desc}
                        </motion.p>
                    )}
                </AnimatePresence>
            </motion.div>
        </motion.button>
    )
}

export default Item
