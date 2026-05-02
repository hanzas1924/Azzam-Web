"use client"

import type { PropsWithChildren } from "react"
import { AnimatePresence } from "framer-motion"

export function PresenceWrapper({ children }: PropsWithChildren) {
  return <AnimatePresence initial={false}>{children}</AnimatePresence>
}

