"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"

type AnimatedOrbsProps = {
  className?: string
  intensity?: "subtle" | "normal"
  enableParallax?: boolean
}

export function AnimatedOrbs({
  className,
  intensity = "subtle",
  enableParallax = false,
}: AnimatedOrbsProps) {
  const reduceMotion = useReducedMotion()
  const baseOpacity = intensity === "subtle" ? 0.55 : 0.75
  const { scrollY } = useScroll()
  const parallaxY = useTransform(scrollY, [0, 1600], [0, -48])
  const wrapperY = enableParallax && !reduceMotion ? parallaxY : 0

  return (
    <motion.div
      className={[
        "pointer-events-none absolute inset-0 overflow-hidden",
        className ?? "",
      ].join(" ")}
      aria-hidden="true"
      style={{ y: wrapperY }}
    >
      <motion.div
        className="absolute -top-44 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-gradient-to-tr from-primary/16 via-sky-300/10 to-amber-200/10 blur-3xl"
        style={{ opacity: baseOpacity, willChange: reduceMotion ? "auto" : "transform" }}
        initial={false}
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 34, -18, 0],
                y: [0, -22, 12, 0],
                scale: [1, 1.06, 1.02, 1],
              }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : { duration: 24, ease: "easeInOut", repeat: Infinity, repeatType: "mirror" }
        }
      />

      <motion.div
        className="absolute -bottom-48 right-[-10rem] h-[32rem] w-[32rem] rounded-full bg-gradient-to-tr from-violet-300/8 via-primary/12 to-secondary blur-3xl"
        style={{ opacity: baseOpacity * 0.9, willChange: reduceMotion ? "auto" : "transform" }}
        initial={false}
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, -30, 16, 0],
                y: [0, 24, -10, 0],
                scale: [1, 1.08, 1.03, 1],
              }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                duration: 28,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "mirror",
                delay: 0.6,
              }
        }
      />

      <motion.div
        className="absolute left-[-8rem] top-[22%] h-[28rem] w-[28rem] rounded-full bg-gradient-to-tr from-amber-200/10 via-primary/8 to-cyan-200/6 blur-3xl"
        style={{ opacity: baseOpacity * 0.75, willChange: reduceMotion ? "auto" : "transform" }}
        initial={false}
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 26, -12, 0],
                y: [0, 14, -16, 0],
                scale: [1, 1.05, 1.01, 1],
              }
        }
        transition={
          reduceMotion
            ? { duration: 0 }
            : {
                duration: 21,
                ease: "easeInOut",
                repeat: Infinity,
                repeatType: "mirror",
                delay: 1.1,
              }
        }
      />
    </motion.div>
  )
}

