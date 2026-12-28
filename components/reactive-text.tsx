"use client"

import { useEffect, useRef, type CSSProperties, type PointerEvent } from "react"

interface ReactiveTextProps {
  text: string
  /** Anima a entrada das letras quando a página carrega. */
  entrance?: boolean
}

type LetterStyle = CSSProperties & { "--i": number }

const REST = 0.004

// Cada letra recebe --heat (0 a 1) conforme a distância até o ponteiro.
// O CSS transforma esse valor em cor e altura, sem recalcular o layout.
export function ReactiveText({ text, entrance = false }: ReactiveTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null)
  const pointer = useRef<{ x: number; y: number } | null>(null)
  const frame = useRef(0)
  const heat = useRef<number[]>([])

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function tick() {
    const root = rootRef.current
    if (!root) return
    const letters = root.querySelectorAll<HTMLElement>("[data-letter]")
    const bounds = root.getBoundingClientRect()
    const radius = parseFloat(getComputedStyle(root).fontSize) * 1.5
    const target = pointer.current
    let moving = false

    // Lê todas as posições antes de escrever qualquer estilo.
    const goals = Array.from(letters, (letter) => {
      if (!target) return 0
      const x = bounds.left + letter.offsetLeft + letter.offsetWidth / 2
      const y = bounds.top + letter.offsetTop + letter.offsetHeight / 2
      const closeness = Math.max(0, 1 - Math.hypot(target.x - x, target.y - y) / radius)
      return closeness * closeness * (3 - 2 * closeness)
    })

    letters.forEach((letter, i) => {
      const current = heat.current[i] ?? 0
      let next = current + (goals[i] - current) * (goals[i] > current ? 0.22 : 0.07)
      if (Math.abs(goals[i] - next) < REST) next = goals[i]
      else moving = true
      if (next !== current) letter.style.setProperty("--heat", next.toFixed(3))
      heat.current[i] = next
    })

    frame.current = moving ? requestAnimationFrame(tick) : 0
  }

  function wake() {
    if (!frame.current) frame.current = requestAnimationFrame(tick)
  }

  function onPointerMove(event: PointerEvent) {
    pointer.current = { x: event.clientX, y: event.clientY }
    wake()
  }

  function onPointerLeave() {
    pointer.current = null
    wake()
  }

  const words = text.split(" ")
  const offsets = words.map((_, w) => words.slice(0, w).join("").length)

  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        ref={rootRef}
        aria-hidden="true"
        className={`reactive-text ${entrance ? "reactive-text-entrance" : ""}`}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onPointerCancel={onPointerLeave}
      >
        {words.map((word, w) => (
          <span key={`${word}-${w}`}>
            {w > 0 && " "}
            <span className="whitespace-nowrap">
              {Array.from(word).map((char, c) => {
                const style: LetterStyle = { "--i": offsets[w] + c }
                return (
                  <span key={c} data-letter="" style={style}>
                    <span>{char}</span>
                  </span>
                )
              })}
            </span>
          </span>
        ))}
      </span>
    </>
  )
}
