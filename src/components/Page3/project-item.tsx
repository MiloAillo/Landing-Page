interface ProjectInterface {
    image?: string
    tittle: string
    desc: string
    tag?: string[]
    source?: string
    live?: string
    parallax: boolean
}

function Item({ image, tittle, desc, tag, source, live, parallax }: ProjectInterface) {

    return (
        <div className={parallax
            ? "w-[400px] flex flex-col items-center justify-center"
            : "flex flex-col items-center justify-center mx-[20px] w-full"}>
            <div className={parallax
                ? "w-full h-[225px] bg-[#F7F7F7] flex justify-center items-center rounded-t-[10px] border-r border-t border-l border-[#2C2C2C] box-border overflow-hidden"
                : "hidden"}>
                {image !== undefined
                    ? parallax && (
                        <img
                            src={`/projects/${image}`}
                            alt={`${tittle} preview`}
                            width={800}
                            height={450}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                        />
                    )
                    : 'No Image Provided'}
            </div>
            <div className={parallax
                ? "w-full h-[281px] p-[25px] flex justify-center items-center rounded-b-[10px] border-r border-b border-l border-[rgba(34,34,34,0.85)] bg-[rgba(34,34,34,0.85)] box-border"
                : "w-full p-[25px] flex justify-center items-center rounded-[15px] bg-[rgba(34,34,34,0.85)] box-border"}>
                <div className={parallax
                    ? "flex flex-col justify-between w-full h-full"
                    : "flex flex-col gap-[30px] w-full h-full"}>
                    <div className="flex flex-col w-full h-auto font-bahnschrift">
                        <div className="text-[clamp(24px,3vw,32px)] font-bold text-[#F7F7F7] ">{tittle}</div>
                        <div className="text-[clamp(18px,3vw,20px)] font-light text-[rgba(247,247,247,0.74)]">{desc}</div>
                    </div>
                    <div className="flex flex-col w-full h-auto gap-[10px]">
                        <div className="flex flex-row items-center justify-start w-full h-auto gap-[8px]">
                            {tag?.map((e) => {
                                return <div key={e} className="text-[13px] text-[#2C2C2C] font-assistant bg-[#F7F7F7] inline-flex justify-center items-center px-[10px] py-[5px] rounded-[15px]">{e}</div>
                            })}
                        </div>
                        <div className="flex flex-row justify-between w-full h-auto">
                            <p>
                                {source !== undefined
                                    ? <a href={source} className="font-bahnschrift text-[#F7F7F7]">{`< View Source`}</a>
                                    : <span className="font-bahnschrift text-[#A8AEB8]">{`< View Source`}</span>}
                            </p>
                            <p>
                                {live !== undefined
                                    ? <a href={live} className="font-bahnschrift text-[#F7F7F7]">View {`${tittle === "AutoForward" ? "Demo" : "Live"} >`}</a>
                                    : <span className="font-bahnschrift text-[#A8AEB8]">View {`${tittle === "AutoForward" ? "Demo" : "Live"} >`}</span>}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Item
