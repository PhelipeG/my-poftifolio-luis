"use client"

import type { PointerEvent, ReactNode } from "react"
import { motion, useReducedMotion, useSpring } from "framer-motion"

const MAX_DEGREES = 5
const SPRING = { stiffness: 140, damping: 18 }

// Inclina a imagem em perspectiva conforme o mouse. Ignora toque.
export function TiltFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion()
  const rotateX = useSpring(0, SPRING)
  const rotateY = useSpring(0, SPRING)

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse") return
    const rect = event.currentTarget.getBoundingClientRect()
    rotateY.set(((event.clientX - rect.left) / rect.width - 0.5) * 2 * MAX_DEGREES)
    rotateX.set(((event.clientY - rect.top) / rect.height - 0.5) * -2 * MAX_DEGREES)
  }

  function onPointerLeave() {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <div className="[perspective:1100px]" onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <motion.div style={{ rotateX, rotateY }} className={className}>
        {children}
      </motion.div>
    </div>
  )
}
