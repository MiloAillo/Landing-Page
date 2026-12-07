interface ItemInterface {
    lowercaseName: string
    image: string
    name: string
    desc: string
    parallax: boolean
}

function Item({ image, name, desc, parallax}: ItemInterface) {
    return (
        <div className={parallax
            ? "flex flex-row items-center gap-[20px]"
            : "flex flex-col items-center gap-[5px]"}>
            <div className="w-[clamp(70px,3vw,100px)] h-[clamp(70px,3vw,100px)] p-[15px] flex justify-center items-center bg-[#F7F7F7] rounded-[5px] box-content">
                <div className=""
                style={{
                background: `url(/${image})`,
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
                <p className={parallax
                    ? "text-[clamp(16px,3vw,20px)] [font-weight:350] text-[#F7F7F7] w-[300px]"
                    : "hidden"}>{desc}</p>
            </div>
        </div>
    )
}

export default Item
