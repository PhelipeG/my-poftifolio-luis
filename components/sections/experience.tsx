"use client"

import { useRef } from "react"
import { motion, useScroll } from "framer-motion"
import { SectionHeading } from "@/components/section-heading"
import { experience } from "@/data/experience-data"

export function Experience() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 65%", "end 65%"],
  })

  return (
    <section id="experiencia" className="border-t border-line bg-surface">
      <div className="page-shell section-space">
        <SectionHeading title="Experiência">
          Do estágio em front-end ao desenvolvimento mobile, com os resultados de cada etapa.
        </SectionHeading>

        <ol ref={listRef} className="relative mt-16 border-l border-line">
          <motion.span
            aria-hidden="true"
            style={{ scaleY: scrollYProgress }}
            className="absolute -left-px top-0 h-full w-px origin-top bg-accent"
          />
          {experience.map((job) => (
            <li
              key={job.period}
              className="grid gap-x-12 gap-y-5 pb-16 pl-6 last:pb-0 sm:pl-10 lg:grid-cols-[17rem_1fr]"
            >
              <div>
                <p className="text-sm tabular-nums text-muted">{job.period}</p>
                <h3 className="mt-1.5 font-display text-2xl font-bold leading-tight">{job.title}</h3>
                <p className="mt-1.5 text-muted">
                  {job.company}
                  {job.location && `, ${job.location}`}
                </p>
              </div>
              <div className="max-w-2xl">
                {job.results && (
                  <ul className="space-y-2 text-lg font-semibold leading-snug">
                    {job.results.map((result) => (
                      <li key={result}>{result}</li>
                    ))}
                  </ul>
                )}
                <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-subtle">
                  {job.description.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {job.stack && <p className="mt-5 text-sm text-subtle">{job.stack.join(", ")}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
