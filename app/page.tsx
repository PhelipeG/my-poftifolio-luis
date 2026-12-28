import { SiteFooter } from "@/components/site-footer"
import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/sections/hero"
import { Results } from "@/components/sections/results"
import { Projects } from "@/components/sections/projects"
import { Experience } from "@/components/sections/experience"
import { TechnicalTests } from "@/components/sections/technical-tests"
import { About } from "@/components/sections/about"
import { Services } from "@/components/sections/services"
import { Contact } from "@/components/sections/contact"

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Results />
        <Projects />
        <Experience />
        <TechnicalTests />
        <About />
        <Services />
        <Contact />
      </main>
      <SiteFooter />
    </>
  )
}
