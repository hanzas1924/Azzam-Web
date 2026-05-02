"use client"

import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { FloatingShapes } from "./floating-shapes"
import { HeroGreeting } from "./hero-greeting"
import { HoverScale } from "./hover-scale"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent">
      {/* Original gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />

      {/* Original floating shapes */}
      <FloatingShapes />

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-0.5 bg-primary" />
          <span className="font-mono text-primary tracking-wider">
            <HeroGreeting />
          </span>
          <span className="w-0.5 h-5 bg-primary animate-pulse" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 tracking-tight">
          Mohammad Azzam
        </h1>

        <p className="font-mono text-sm md:text-base text-foreground mb-6 tracking-wider">
          Student & Library Technology Specialist
        </p>

        <p className="text-muted-foreground leading-relaxed max-w-2xl mb-10 font-mono text-sm">
          A dedicated student at Fajrussalam and an active member of the LKSF organisation.
          I specialise in merging graphic design with library management systems to create
          modern academic environments.
        </p>

        <div className="flex flex-wrap gap-4">
          <HoverScale className="inline-flex">
            <Link
              href="#projects"
              className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-mono text-sm tracking-wider hover:bg-primary/90 transition-colors"
            >
              VIEW PROJECTS
            </Link>
          </HoverScale>
          <HoverScale className="inline-flex">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-border text-foreground font-mono text-sm tracking-wider hover:bg-secondary transition-colors"
            >
              GET IN TOUCH
            </Link>
          </HoverScale>
        </div>
      </div>

      {/* Original scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="font-mono text-xs text-muted-foreground tracking-widest">SCROLL</span>
        <div className="w-0.5 h-8 bg-primary animate-bounce" />
        <ChevronDown className="text-primary animate-bounce" size={20} />
      </div>
    </section>
  )
}
