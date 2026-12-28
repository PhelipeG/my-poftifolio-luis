"use client"

import { MotionConfig, useReducedMotion } from "framer-motion"
import { ReactLenis } from "lenis/react"

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.12,
        smoothWheel: !reduce,
        anchors: { offset: -80, immediate: Boolean(reduce) },
      }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ReactLenis>
  )
}
