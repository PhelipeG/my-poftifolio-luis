import { ArrowUp } from "lucide-react"
import { ReactiveText } from "@/components/reactive-text"
import { navigation } from "@/data/navigation-data"
import { profile } from "@/data/profile-data"

interface FooterLink {
  label: string
  href: string
  kind?: "external" | "download"
}

const columns: { title: string; links: FooterLink[] }[] = [
  { title: "Navegar", links: navigation },
  {
    title: "Currículo em PDF",
    links: [
      { label: "Mobile", href: profile.resumes.mobile, kind: "download" },
      { label: "Front-end", href: profile.resumes.frontend, kind: "download" },
    ],
  },
  {
    title: "Perfis",
    links: [
      { label: "LinkedIn", href: profile.linkedin, kind: "external" },
      { label: "GitHub", href: profile.github, kind: "external" },
    ],
  },
  {
    title: "Contato",
    links: [
      { label: "Enviar e-mail", href: `mailto:${profile.email}` },
      { label: profile.phone, href: "tel:+5599992169563" },
    ],
  },
]

export function SiteFooter() {
  return (
    <div className="bg-surface">
      <footer className="site-footer rounded-t-[2rem] bg-accent text-background lg:rounded-t-[3rem]">
        <div className="page-shell pb-8 pt-16 lg:pt-20">
          <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[2fr_1fr_1fr_1fr]">
            {columns.map((column, index) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="font-bold">{column.title}</h2>
                <ul className={`mt-4 gap-x-10 ${index === 0 ? "lg:max-w-sm lg:columns-2" : ""}`}>
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        download={link.kind === "download" ? true : undefined}
                        target={link.kind === "external" ? "_blank" : undefined}
                        rel={link.kind === "external" ? "noopener noreferrer" : undefined}
                        className="footer-link"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="mt-16 [container-type:inline-size] lg:mt-24">
            <p className="footer-wordmark font-display font-bold">
              <ReactiveText text={profile.name} />
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-background/20 pt-6 text-sm font-semibold">
            <p>
              © {new Date().getFullYear()} {profile.name}. {profile.location}.
            </p>
            <a href="#inicio" className="footer-link inline-flex items-center gap-2">
              Voltar ao topo
              <ArrowUp size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
