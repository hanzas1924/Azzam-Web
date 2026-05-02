"use client"

import { useEffect, useMemo, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

type HeroGreetingProps = {
  greetings?: string[]
  intervalMs?: number
  className?: string
}

export function HeroGreeting({
  greetings,
  intervalMs = 2000,
  className,
}: HeroGreetingProps) {
  const reduceMotion = useReducedMotion()
  const items = useMemo(
    () => greetings ?? ["Hello", "Hola", "Bonjour", "Selamat Datang", "Marhaban"],
    [greetings],
  )

  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (items.length <= 1) return
    if (reduceMotion) return

    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % items.length)
    }, intervalMs)

    return () => window.clearInterval(id)
  }, [intervalMs, items.length, reduceMotion])

  const current = items[index] ?? ""

  if (reduceMotion) {
    return <span className={className}>{current}</span>
  }

  return (
    <span className={className} aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={current}
          className="inline-block will-change-transform"
          initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
          animate={{
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: { type: "spring", stiffness: 80, damping: 20 },
          }}
          exit={{
            opacity: 0,
            y: -8,
            filter: "blur(10px)",
            transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
          }}
        >
          {current}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}

