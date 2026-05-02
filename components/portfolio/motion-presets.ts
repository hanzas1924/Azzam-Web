"use client"

export const spring70 = { type: "spring", stiffness: 70, damping: 20 } as const

export const fadeUpSpring70 = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: spring70,
  },
} as const

export const staggerChildren01 = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1 },
  },
} as const

