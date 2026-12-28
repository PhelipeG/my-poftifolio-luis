import Image from "next/image"
import { ExternalLinks } from "@/components/external-links"
import { SectionHeading } from "@/components/section-heading"
import { SpotlightCard } from "@/components/spotlight-card"
import { technicalTestsData } from "@/data/technical-tests-data"

export function TechnicalTests() {
  return (
    <section id="testes" className="page-shell section-space">
      <SectionHeading title="Testes técnicos">
        Entregas de processos seletivos reais, com o código aberto para você
        avaliar arquitetura, testes e decisões.
      </SectionHeading>

      <ul className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {technicalTestsData.map((test) => (
          <li key={test.title}>
            <SpotlightCard className="flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface">
              <div className="relative aspect-[16/10] bg-elevated">
                <Image
                  src={test.image}
                  alt={`Telas do projeto ${test.title}`}
                  fill
                  sizes="(max-width: 768px) 92vw, (max-width: 1280px) 46vw, 430px"
                  className={test.imageFit === "contain" ? "object-contain p-3" : "object-cover object-top"}
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-bold leading-snug">{test.title}</h3>
                <p className="mt-1 text-sm text-muted">Vaga: {test.position}</p>
                <p className="mt-4 leading-relaxed text-muted">{test.description}</p>
                <p className="mb-6 mt-4 text-sm text-subtle">{test.technologies.join(", ")}</p>
                <div className="mt-auto">
                  <ExternalLinks links={test.links} project={test.title} />
                </div>
              </div>
            </SpotlightCard>
          </li>
        ))}
      </ul>
    </section>
  )
}
