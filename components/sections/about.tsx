import Image from "next/image"
import { Reveal } from "@/components/reveal"
import { about } from "@/data/about-data"
import { education } from "@/data/education-data"
import { profile } from "@/data/profile-data"
import { skillGroups } from "@/data/skills-data"

export function About() {
  return (
    <section id="sobre" className="border-t border-line bg-black">
      <div className="page-shell section-space grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md">
            <Image
              src="/images/hero-portrait.png"
              alt={`Retrato de ${profile.name}`}
              fill
              sizes="(max-width: 1024px) 448px, 520px"
              className="object-cover"
            />
          </div>
        </Reveal>

        <div>
          <h2 className="section-title">Sobre mim</h2>
          <div className="mt-7 max-w-2xl space-y-5 text-lg leading-relaxed text-muted">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <h3 className="mt-14 text-xl font-bold">Competências</h3>
          <dl className="mt-5 border-t border-line">
            {skillGroups.map((group) => (
              <div key={group.id} className="grid gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[11rem_1fr]">
                <dt className="font-semibold">{group.label}</dt>
                <dd className="leading-relaxed text-muted">{group.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-14 text-xl font-bold">Formação</h3>
          <ul className="mt-5 space-y-6">
            {education.map((item) => (
              <li key={item.course}>
                <p className="font-semibold">{item.course}</p>
                <p className="mt-1 text-muted">
                  {item.institution}. {item.duration}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
