"use client"

import type { PropsWithChildren } from "react"
import { motion } from "framer-motion"
import { fadeUpSpring70 } from "./motion-presets"

type SectionMotionProps = PropsWithChildren<{
  /** Keeps layout identical by using display: contents */
  viewportAmount?: number
}>

export function SectionMotion({ children, viewportAmount = 0.25 }: SectionMotionProps) {
  return (
    <motion.div
      className="contents"
      variants={fadeUpSpring70}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: viewportAmount }}
    >
      {children}
    </motion.div>
  )
}

