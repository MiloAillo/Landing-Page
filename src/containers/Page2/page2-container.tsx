import Page2Content, { type TechCategory } from "../../components/Page2/page2-content"
import { useState } from "react"

interface mainInterface {
  parallax: boolean
}

function Page2({ parallax }: mainInterface) {
  const [ selectedTech, setSelectedTech] = useState<TechCategory>("Web Development")

  function WebDevelopmentTech(): void {
    setSelectedTech("Web Development")
  }
  function GameDevelopmentTech(): void {
    setSelectedTech("Game Development")
  }
  function CreativeDesignTech(): void {
    setSelectedTech("Creative Design")
  }
  function InfrastructureTech(): void {
    setSelectedTech("Infrastructure")
  }
  function EnvironmentTech(): void {
    setSelectedTech("Environment")
  }

  return (
    <div className="relative w-screen bg-[#2C2C2C] z-[11]">
      <div className={parallax
        ? "pb-[50px] flex flex-col items-center gap-[50px] z-[100]"
        : "-mt-[10px] flex flex-col items-center gap-[25px]"}></div>
      <Page2Content
        selectedTech={selectedTech} 
        toWebDevelopment={WebDevelopmentTech} 
        toGameDevelopment={GameDevelopmentTech} 
        toCreativeDesign={CreativeDesignTech} 
        toInfrastructure={InfrastructureTech} 
        toEnvironment={EnvironmentTech} 
        parallax={parallax}
      />
    </div>
  )    
}

export default Page2
