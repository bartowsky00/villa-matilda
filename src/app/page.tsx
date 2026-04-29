import Hero from "@/components/sections/Hero"
import SuitePreview from "@/components/sections/SuitePreview"
import ServiziSection from "@/components/sections/ServiziSection"
import ColazioneBanner from "@/components/sections/ColazioneBanner"
import RecensioniSection from "@/components/sections/RecensioniSection"

export default function Home() {
  return (
    <>
      <Hero />
      <SuitePreview />
      <ServiziSection />
      <ColazioneBanner />
      <RecensioniSection />
    </>
  )
}
