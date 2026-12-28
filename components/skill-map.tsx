"use client"

import { useEffect, useRef, useState } from "react"
import { getSkillColor, getSkillIcon } from "@/components/skill-icons"
import { skillGroups } from "@/data/skills-data"
import type { SkillScene } from "@/lib/skill-scene"

const allSkills = skillGroups.flatMap((group) => group.skills)
const allIcons = allSkills.map(getSkillIcon)

export function SkillMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const labelsRef = useRef<(HTMLSpanElement | null)[]>([])
  const tooltipRef = useRef<HTMLDivElement>(null)
  const sceneRef = useRef<SkillScene | null>(null)
  const selectedRef = useRef(0)
  const [selected, setSelected] = useState(0)
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading")

  const [tooltip, setTooltip] = useState({ index: 0, open: false })

  useEffect(() => {
    let cancelled = false

    async function start() {
      try {
        // three.js fica fora do bundle inicial e só chega depois do conteúdo.
        const { createSkillScene } = await import("@/lib/skill-scene")
        const container = containerRef.current
        const tooltipElement = tooltipRef.current
        if (cancelled || !container || !tooltipElement) return
        sceneRef.current = createSkillScene({
          container,
          labels: labelsRef.current.filter((el): el is HTMLSpanElement => el !== null),
          tooltip: tooltipElement,
          groups: skillGroups,
          initial: selectedRef.current,
          reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          // Ao fechar, mantém o último nome enquanto o tooltip some.
          onHover: (index) =>
            setTooltip((current) =>
              index === null ? { ...current, open: false } : { index, open: true }
            ),
        })
        setStatus("ready")
      } catch {
        if (!cancelled) setStatus("failed")
      }
    }

    const timer = window.setTimeout(start, 200)
    return () => {
      cancelled = true
      window.clearTimeout(timer)
      sceneRef.current?.dispose()
      sceneRef.current = null
    }
  }, [])

  function select(index: number) {
    selectedRef.current = index
    setSelected(index)
    sceneRef.current?.select(index)
  }

  const group = skillGroups[selected]
  const TooltipIcon = allIcons[tooltip.index]

  return (
    <div>
      <div className="relative h-[400px] sm:h-[460px] lg:h-[500px]">
        <div
          ref={containerRef}
          aria-hidden="true"
          className={`absolute inset-0 overflow-hidden transition-opacity duration-1000 ${
            status === "ready" ? "opacity-100" : "opacity-0"
          }`}
        >
          {allSkills.map((skill, index) => {
            const Icon = getSkillIcon(skill)
            return (
              <span
                key={`${skill}-${index}`}
                ref={(el) => {
                  labelsRef.current[index] = el
                }}
                className="pointer-events-none absolute left-0 top-0 w-max max-w-[7rem] text-balance text-[13px] leading-tight sm:max-w-none font-semibold text-foreground opacity-0 md:text-base"
              >
                {/* A cena 3D lê este SVG para desenhar a logo no disco. */}
                <Icon className="hidden" style={{ color: getSkillColor(skill) }} />
                {skill}
              </span>
            )
          })}
        </div>

        <div ref={tooltipRef} aria-hidden="true" className="skill-tooltip" data-open={tooltip.open}>
          <div key={tooltip.index} className="skill-tooltip-body">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-background">
              <TooltipIcon
                className="h-4 w-4"
                style={{ color: getSkillColor(allSkills[tooltip.index]) }}
              />
            </span>
            {allSkills[tooltip.index]}
          </div>
        </div>

        {status === "failed" && (
          <ul className="absolute inset-0 grid grid-cols-2 content-center gap-x-6 gap-y-4 font-semibold sm:text-lg">
            {group.skills.map((skill) => {
              const Icon = getSkillIcon(skill)
              return (
                <li key={skill} className="flex items-center gap-3">
                  <span aria-hidden="true" className="text-2xl">
                    <Icon className="h-6 w-6" style={{ color: getSkillColor(skill) }} />
                  </span>
                  {skill}
                </li>
              )
            })}
          </ul>
        )}
      </div>

      <div role="group" aria-label="Explorar competências por área" className="flex flex-wrap gap-2">
        {skillGroups.map((item, index) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={selected === index}
            onClick={() => select(index)}
            className={`chip ${selected === index ? "chip-active" : ""}`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 min-h-[3rem] max-w-md text-sm leading-relaxed text-muted">
        {group.summary}
        <span className="sr-only"> Inclui: {group.skills.join(", ")}.</span>
      </p>
    </div>
  )
}
