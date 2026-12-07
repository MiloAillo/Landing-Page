import Page2Content from "../../components/Page2/page2-content"
import { useState } from "react"

interface mainInterface {
  parallax: boolean
}

function Page2({ parallax }: mainInterface) {
  const [ selectedTech, setSelectedTech] = useState<"Languages" | "Frameworks" | "Tools" | "Databases">("Languages")

  function LanguagesTech(): void {
    setSelectedTech("Languages")
  }
  function FrameworksTech(): void {
    setSelectedTech("Frameworks")
  }
  function Toolstech(): void {
    setSelectedTech("Tools")
  }
  function DatabasesTech(): void {
    setSelectedTech("Databases")
  }

  return (
    <div className="relative w-screen bg-[#2C2C2C] z-[11]">
      <div className={parallax
        ? "pb-[50px] flex flex-col items-center gap-[50px] z-[100]"
        : "-mt-[10px] flex flex-col items-center gap-[25px]"}></div>
      <Page2Content
        selectedTech={selectedTech} 
        toLanguages={LanguagesTech} 
        toFrameworks={FrameworksTech} 
        toTools={Toolstech} 
        toDatabases={DatabasesTech} 
        parallax={parallax}
      />
    </div>
  )    
}

export default Page2
