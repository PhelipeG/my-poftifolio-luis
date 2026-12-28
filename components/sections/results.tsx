"use client"

import { motion } from "framer-motion"
import { loginResult, results } from "@/data/results-data"

const seconds = (value: number) => `${value.toLocaleString("pt-BR")} s`

export function Results() {
  const bars = [
    { label: "Antes", value: loginResult.before, color: "bg-subtle" },
    { label: "Depois", value: loginResult.after, color: "bg-accent" },
  ]

  return (
    <section aria-labelledby="resultados" className="border-y border-line bg-surface">
      <div className="page-shell grid gap-14 py-16 lg:grid-cols-2 lg:gap-20 lg:py-20">
        <div>
          <h2 id="resultados" className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            {loginResult.title}
          </h2>
          <p className="mt-4 max-w-lg leading-relaxed text-muted">{loginResult.description}</p>
          <dl className="mt-8 space-y-4">
            {bars.map((bar) => (
              <div key={bar.label} className="grid grid-cols-[4rem_1fr_4rem] items-center gap-3">
                <dt className="text-sm text-muted">{bar.label}</dt>
                <dd className="order-last text-right font-semibold tabular-nums">{seconds(bar.value)}</dd>
                <div aria-hidden="true" className="h-3">
                  <motion.div
                    className={`h-full origin-left rounded-sm ${bar.color}`}
                    style={{ width: `${(bar.value / loginResult.before) * 100}%` }}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: bar.value / 3, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </dl>
        </div>

        <ul className="flex flex-col justify-center divide-y divide-line">
          {results.map((result) => (
            <li key={result.title} className="grid grid-cols-[5.5rem_1fr] items-baseline gap-5 py-5 first:pt-0 last:pb-0">
              <span className="font-display text-4xl font-bold tabular-nums">{result.value}</span>
              <div>
                <p className="font-semibold">{result.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{result.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
