import { Download } from "lucide-react"
import { FaGithub, FaLinkedinIn } from "react-icons/fa"
import { ReactiveText } from "@/components/reactive-text"
import { SkillMap } from "@/components/skill-map"
import { profile } from "@/data/profile-data"

// Espaço rígido para a quebra cair em "Engenheiro / de Software".
const title = profile.role.replace(" de ", " de\u00a0")

export function Hero() {
  return (
    <section
      id="inicio"
      className="page-shell grid items-center gap-x-12 gap-y-10 pb-20 pt-28 lg:min-h-[100svh] lg:grid-cols-[1.05fr_0.95fr] lg:pb-12"
    >
      <div>
        <p className="text-lg font-semibold text-foreground">{profile.name}</p>
        <h1 className="mt-4 font-display text-[clamp(2.75rem,6.4vw,5.75rem)] font-bold leading-[0.98] tracking-[-0.03em]">
          <ReactiveText text={title} entrance />
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted">
          Desenvolvo apps com React Native no Grupo Smarti e crio produtos web e
          mobile que usam modelos de linguagem para buscar, transcrever e
          recomendar.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#projetos" className="button-primary">
            Ver projetos
          </a>
          <a href={profile.resumes.mobile} download className="button-secondary">
            <Download size={17} aria-hidden="true" />
            Baixar currículo
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub (abre em nova aba)"
            className="icon-button"
          >
            <FaGithub size={19} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn (abre em nova aba)"
            className="icon-button"
          >
            <FaLinkedinIn size={19} />
          </a>
        </div>

        <p className="mt-7 text-sm text-muted">
          {profile.location}. Disponível para trabalho 100% remoto.
        </p>
      </div>

      <SkillMap />
    </section>
  )
}
