"use client"

import type { PropsWithChildren } from "react"
import { motion } from "framer-motion"
import { spring70 } from "./motion-presets"

type HoverScaleProps = PropsWithChildren<{
  className?: string
}>

export function HoverScale({ className, children }: HoverScaleProps) {
  return (
    <motion.div
      className={className}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.99 }}
      transition={spring70}
      style={{ willChange: "transform" }}
    >
      {children}
    </motion.div>
  )
}

