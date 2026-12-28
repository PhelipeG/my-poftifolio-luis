import { ArrowUpRight } from "lucide-react"
import type { ProjectLink } from "@/data/projects-data"

export function ExternalLinks({ links, project }: { links: ProjectLink[]; project: string }) {
  if (links.length === 0) return <p className="text-sm text-subtle">Código privado</p>

  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2">
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-link">
            {link.label}
            <span className="sr-only"> de {project} (abre em nova aba)</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  )
}
