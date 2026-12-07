import Item from "./tech-item"

interface Page2ContentInterface {
    selectedTech: "Languages" | "Frameworks" | "Tools" | "Databases"
    toLanguages:  () => void
    toFrameworks: () => void
    toTools: () => void
    toDatabases: () => void
    parallax: boolean
}

function Page2Content({ selectedTech, toLanguages, toFrameworks, toTools, toDatabases, parallax }: Page2ContentInterface) {
    const buttonBase = "w-auto h-[37px] rounded-[15px] font-alata font-normal leading-[37px] flex items-center box-content"
    const buttonSelected = "bg-[#2C2C2C] text-[#F7F7F7] border-2 border-[#F7F7F7]"
    const buttonIdle = "bg-[#F7F7F7] text-[#2C2C2C] border-0"
    const buttonPadding = parallax ? "px-[30px] py-[3px]" : "px-[15px] py-[2px]"

    return (
        <div className={parallax
            ? "pb-[50px] flex flex-col items-center gap-[50px] z-[100]"
            : "-mt-[10px] flex flex-col items-center gap-[25px]"}>
            <div className="flex flex-col items-center font-bahnschrift">
                <p className="text-[clamp(18px,3vw,24px)] font-light text-[rgba(238,238,238,0.71)]">This is my</p>
                <p className={parallax
                    ? "text-[clamp(32px,6vw,64px)] font-normal text-[#F7F7F7]"
                    : "text-[clamp(32px,6vw,64px)] font-medium text-[#F7F7F7]"}>Tech Stacks</p>
            </div>
            <div className={parallax
                ? "flex flex-wrap flex-row justify-center gap-[20px]"
                : "flex flex-row flex-wrap justify-center gap-[15px]"}>
                <button className={`${buttonBase} ${buttonPadding} ${selectedTech === "Languages" ? buttonSelected : buttonIdle}`} onClick={toLanguages}>Languages</button>
                <button className={`${buttonBase} ${buttonPadding} ${selectedTech === "Frameworks" ? buttonSelected : buttonIdle}`} onClick={toFrameworks}>Frameworks & Libraries</button>
                <button className={`${buttonBase} ${buttonPadding} ${selectedTech === "Tools" ? buttonSelected : buttonIdle}`} onClick={toTools}>Tools</button>
                <button className={`${buttonBase} ${buttonPadding} ${selectedTech === "Databases" ? buttonSelected : buttonIdle}`} onClick={toDatabases}>Databases</button>
            </div>
            <div className="flex justify-center w-[90%]">
                <div className={`flex-wrap gap-y-[20px] gap-x-[35px] justify-center w-fit ${selectedTech === "Languages" ? "inline-flex" : "hidden"}`}>
                    <Item lowercaseName={"javascript"} name={"Javascript"} image={"javascript.png"} desc={"The language i used since the beginning of my journey"} parallax={parallax}/>
                    <Item lowercaseName={"typescript"} name={"Typescript"} image={"typescript.png"} desc={"Supercharged Javascript i use to avoid production bugs nightmare"} parallax={parallax}/>
                    <Item lowercaseName={"php"} name={"PHP"} image={"php.png"} desc={"A language i had to learn to use Laravel"} parallax={parallax}/>
                </div>
                <div className={`flex-wrap gap-y-[20px] gap-x-[35px] justify-center w-fit ${selectedTech === "Frameworks" ? "inline-flex" : "hidden"}`}>
                    <Item lowercaseName={"react"} name={"React"} image={"react.png"} desc={"My number one frontend library"} parallax={parallax}/>
                    <Item lowercaseName={"nestjs"} name={"NestJS"} image={"nestjs.png"} desc={"A robust and scalable backend framework i have used"} parallax={parallax}/>
                    <Item lowercaseName={"expressjs"} name={"ExpressJS"} image={"express.png"} desc={"A lightweight and fast backend framework i sometimes use"} parallax={parallax}/>
                    <Item lowercaseName={"laravel"} name={"Laravel"} image={"Laravel.png"} desc={"Goated all in one backend"} parallax={parallax}/>
                    <Item lowercaseName={"tailwind"} name={"Tailwind"} image={"Tailwind.png"} desc={"No separate CSS files anymore yay"} parallax={parallax}/>
                </div>
                <div className={`flex-wrap gap-y-[20px] gap-x-[35px] justify-center w-fit ${selectedTech === "Tools" ? "inline-flex" : "hidden"}`}>
                    <Item lowercaseName={"vercel"} name={"Vercel"} image={"vercel.png"} desc={"My way to go for deploying serverless projects"} parallax={parallax}/>
                    <Item lowercaseName={"figma"} name={"Figma"} image={"figma.png"} desc={"A place for me to brainstorm a sleek UI design"} parallax={parallax}/>
                    <Item lowercaseName={"postman"} name={"Postman"} image={"postman.png"} desc={"tool to help me test APIs"} parallax={parallax}/>
                </div>
                <div className={`flex-wrap gap-y-[20px] gap-x-[35px] justify-center w-fit ${selectedTech === "Databases" ? "inline-flex" : "hidden"}`}>
                    <Item lowercaseName={"mysql"} name={"MySQL"} image={"mysql.png"} desc={"Relational database management system i always use"} parallax={parallax}/>
                </div>
            </div>
        </div>
    )
}

export default Page2Content
