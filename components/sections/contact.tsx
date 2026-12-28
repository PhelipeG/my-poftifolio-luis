import { profile } from "@/data/profile-data"

export function Contact() {
  return (
    <section id="contato" className="border-t border-line bg-surface">
      <div className="page-shell section-space">
        <h2 className="section-title max-w-3xl">Tem uma vaga ou um projeto? Me escreva.</h2>
        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-block break-all text-xl font-semibold text-accent underline decoration-accent/40 underline-offset-8 transition-colors hover:decoration-accent md:text-3xl"
        >
          {profile.email}
        </a>
        <p className="mt-8 text-muted">
          Moro em {profile.location} e trabalho 100% remoto.
        </p>
      </div>
    </section>
  )
}
