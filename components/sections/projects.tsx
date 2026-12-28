"use client"

import { useState } from "react"
import Image from "next/image"
import { ExternalLinks } from "@/components/external-links"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { TiltFrame } from "@/components/tilt-frame"
import { featuredProjects, projects, type ProjectCategory } from "@/data/projects-data"

const filters = ["Todos", "IA", "Web", "Mobile"] as const
const INITIAL_COUNT = 6

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos")
  const [expanded, setExpanded] = useState(false)

  const matching =
    filter === "Todos"
      ? projects
      : projects.filter((project) => project.categories.includes(filter as ProjectCategory))
  const visible = expanded ? matching : matching.slice(0, INITIAL_COUNT)
  const hiddenCount = matching.length - visible.length

  return (
    <section id="projetos" className="page-shell section-space">
      <SectionHeading title="Projetos em destaque">
        Dois produtos com IA e um app mobile, com o que cada um faz e como foi construído.
      </SectionHeading>

      <div className="mt-16 space-y-24 lg:space-y-32">
        {featuredProjects.map((project, index) => (
          <article key={project.title} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
            <Reveal className={`lg:col-span-7 ${index % 2 ? "lg:order-last" : ""}`}>
              <TiltFrame className="relative aspect-[3/2] overflow-hidden rounded-xl border border-line bg-elevated">
                <Image
                  src={project.image}
                  alt={`Tela do projeto ${project.title}`}
                  fill
                  sizes="(max-width: 1024px) 92vw, 760px"
                  className="object-cover"
                />
              </TiltFrame>
            </Reveal>

            <div className="lg:col-span-5">
              <h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">{project.title}</h3>
              <p className="mt-4 text-lg leading-relaxed">{project.description}</p>
              <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-subtle">
                {project.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-muted">{project.stack.join(", ")}</p>
              <div className="mt-6">
                <ExternalLinks links={project.links} project={project.title} />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-28 flex flex-wrap items-center justify-between gap-5 lg:mt-36">
        <h3 className="font-display text-3xl font-bold tracking-tight">Mais projetos</h3>
        <div role="group" aria-label="Filtrar projetos" className="flex flex-wrap gap-2">
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => {
                setFilter(option)
                setExpanded(false)
              }}
              className={`chip ${filter === option ? "chip-active" : ""}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-8 grid gap-x-14 border-t border-line lg:grid-cols-2">
        {visible.map((project) => (
          <li key={project.title} className="grid grid-cols-[5.5rem_1fr] gap-5 border-b border-line py-7 sm:grid-cols-[9rem_1fr]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-elevated">
              {project.image ? (
                <Image src={project.image} alt="" fill sizes="144px" className="object-cover object-top" />
              ) : (
                <span aria-hidden="true" className="flex h-full items-center justify-center font-display text-3xl font-bold text-subtle">
                  {project.title.charAt(0)}
                </span>
              )}
            </div>
            <div>
              <h4 className="text-lg font-bold">{project.title}</h4>
              <p className="mt-1.5 leading-relaxed text-muted">{project.description}</p>
              <p className="mb-4 mt-3 text-sm text-subtle">{project.stack.join(", ")}</p>
              <ExternalLinks links={project.links} project={project.title} />
            </div>
          </li>
        ))}
      </ul>

      {hiddenCount > 0 && (
        <button type="button" onClick={() => setExpanded(true)} className="button-secondary mt-10">
          Mostrar mais {hiddenCount} projetos
        </button>
      )}
    </section>
  )
}
