"use client"

import { motion, useReducedMotion } from "framer-motion"

type Shape = {
  id: string
  className: string
  animate: {
    x: number[]
    y: number[]
    rotate?: number[]
    scale?: number[]
  }
  duration: number
  delay?: number
}

const SHAPES: Shape[] = [
  {
    id: "orb-1",
    className:
      "absolute -top-32 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-amber-200/14 via-primary/10 to-transparent blur-3xl opacity-90",
    animate: { x: [0, 34, 0], y: [0, -22, 0], scale: [1, 1.08, 1] },
    duration: 34,
  },
  {
    id: "orb-2",
    className:
      "absolute -bottom-44 right-[-9rem] h-[34rem] w-[34rem] rounded-full bg-gradient-to-tr from-primary/12 via-secondary/55 to-transparent blur-3xl opacity-70",
    animate: { x: [0, -30, 0], y: [0, 28, 0], scale: [1, 1.1, 1] },
    duration: 42,
    delay: 0.5,
  },
  {
    id: "orb-3",
    className:
      "absolute left-[-10rem] top-[22%] h-[26rem] w-[26rem] rounded-full bg-gradient-to-tr from-amber-200/10 via-primary/8 to-transparent blur-3xl opacity-60",
    animate: { x: [0, 40, 0], y: [0, 12, 0], scale: [1, 1.06, 1] },
    duration: 48,
    delay: 0.2,
  },
  {
    id: "orb-4",
    className:
      "absolute right-[-8rem] top-[18%] h-[22rem] w-[22rem] rounded-full bg-gradient-to-tr from-primary/10 via-amber-200/8 to-transparent blur-3xl opacity-55",
    animate: { x: [0, -34, 0], y: [0, -10, 0], scale: [1, 1.07, 1] },
    duration: 44,
    delay: 0.9,
  },
  {
    id: "glyph-1",
    className:
      "absolute left-[10%] top-[34%] h-11 w-11 rounded-2xl border border-amber-200/18 bg-amber-200/5 backdrop-blur-sm",
    animate: { y: [0, -14, 0], rotate: [8, 18, 8] },
    duration: 24,
  },
  {
    id: "glyph-2",
    className:
      "absolute right-[12%] top-[42%] h-12 w-12 rounded-3xl border border-primary/18 bg-primary/5 backdrop-blur-sm",
    animate: { y: [0, 12, 0], rotate: [-10, -20, -10] },
    duration: 28,
    delay: 0.35,
  },
]

export function RoyalBackground() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Modern-royal depth + vignette (keeps text readable) */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background/90" />
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_35%,transparent_0%,rgba(0,0,0,0.22)_68%,rgba(0,0,0,0.6)_100%)]" />

      {/* Floating, soft-blurred gradient orbs (transform-only for GPU smoothness) */}
      {SHAPES.map((s) => (
        <motion.div
          key={s.id}
          className={s.className}
          initial={false}
          animate={reduceMotion ? undefined : s.animate}
          transition={
            reduceMotion
              ? { duration: 0 }
              : { duration: s.duration, repeat: Infinity, ease: "easeInOut", delay: s.delay ?? 0 }
          }
          style={{ willChange: reduceMotion ? "auto" : "transform" }}
        />
      ))}

      {/* Thin gilded rule */}
      <div className="absolute left-1/2 top-[18%] h-px w-[min(42rem,88vw)] -translate-x-1/2 bg-gradient-to-r from-transparent via-amber-200/15 to-transparent" />
    </div>
  )
}

