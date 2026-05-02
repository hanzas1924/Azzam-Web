import { Navbar } from "@/components/portfolio/navbar"
import { Hero } from "@/components/portfolio/hero"
import { About } from "@/components/portfolio/about"
import { Experience } from "@/components/portfolio/experience"
import { Projects } from "@/components/portfolio/projects"
import { Awards } from "@/components/portfolio/awards"
import { Contact } from "@/components/portfolio/contact"
import { Footer } from "@/components/portfolio/footer"
import { PresenceWrapper } from "@/components/portfolio/presence-wrapper"
import { SectionMotion } from "@/components/portfolio/section-motion"
import { AnimatedOrbs } from "@/components/portfolio/animated-orbs"

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-background isolate">
      <AnimatedOrbs
        className="fixed inset-0 z-0"
        intensity="normal"
        enableParallax
      />
      <Navbar />
      <div className="relative z-10">
        <PresenceWrapper>
        <SectionMotion viewportAmount={0.35}>
          <Hero />
        </SectionMotion>
        <SectionMotion>
          <About />
        </SectionMotion>
        <SectionMotion>
          <Experience />
        </SectionMotion>
        <SectionMotion>
          <Projects />
        </SectionMotion>
        <SectionMotion>
          <Awards />
        </SectionMotion>
        <SectionMotion>
          <Contact />
        </SectionMotion>
        <SectionMotion>
          <Footer />
        </SectionMotion>
        </PresenceWrapper>
      </div>
    </main>
  )
}
