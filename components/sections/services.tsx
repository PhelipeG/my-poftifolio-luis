import { SectionHeading } from "@/components/section-heading"
import { services } from "@/data/services-data"

export function Services() {
  return (
    <section id="servicos" className="border-t border-line">
      <div className="page-shell section-space">
        <SectionHeading title="Onde posso ajudar" />
        <ul className="mt-12 grid gap-x-14 gap-y-10 sm:grid-cols-2">
          {services.map((service) => (
            <li key={service.title} className="max-w-md">
              <h3 className="font-display text-2xl font-bold">{service.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
