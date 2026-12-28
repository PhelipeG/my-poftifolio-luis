export interface Job {
  period: string
  title: string
  company: string
  location?: string
  description: string[]
  results?: string[]
  stack?: string[]
}

export const experience: Job[] = [
  {
    period: "06/2026 – atual",
    title: "Desenvolvedor Mobile",
    company: "Grupo Smarti",
    description: [
      "Desenvolvo e evoluo aplicações com React Native, Expo e TypeScript, de novas funcionalidades a correções e melhorias de experiência.",
      "Estruturo o Design System do app com Tailwind CSS v4, NativeWind v4 e componentes reutilizáveis.",
      "Integro APIs REST e cuido de estado, cache e sincronização com TanStack Query e Zustand.",
      "Monitoro erros com Sentry, animo com Reanimated e otimizo listas com Shopify FlashList.",
    ],
    results: [
      "Tela inicial após o login de 3,68 s para 2,68 s (27,2% mais rápida).",
      "74% de cobertura de código em diferentes módulos com Jest.",
    ],
    stack: ["React Native", "Expo", "TypeScript", "TanStack Query", "Zustand", "Jest", "Sentry"],
  },
  {
    period: "10/2025 – 05/2026",
    title: "Desenvolvedor Front-End Pleno",
    company: "Grupo Smarti",
    description: [
      "Migrei módulos de um sistema legado em PHP/Laravel para Vue.js, Nuxt.js e TypeScript.",
      "Evoluí tabelas e filtros do sistema de logística, com cache e sincronização via TanStack Query para telas de grande volume de dados.",
      "Refatorei telas complexas em componentes com Composition API, Tailwind CSS e Shadcn, em arquitetura feature-based documentada.",
      "Automatizei fluxos críticos com Playwright e participei de code reviews e decisões de arquitetura.",
    ],
    results: [
      "12 módulos migrados e mais de 35 testes, com 74,04% de cobertura de linhas.",
      "Cerca de 35% de redução nos tempos de resposta de páginas críticas.",
    ],
    stack: ["Vue.js", "Nuxt.js", "TypeScript", "TanStack Query", "Shadcn", "Playwright"],
  },
  {
    period: "10/2022 – 06/2025",
    title: "Desenvolvedor Front-End, projetos freelance",
    company: "Trabalho autônomo",
    location: "Remoto",
    description: [
      "Desenvolvi sistemas de controle de estoque e gestão de eventos, portais de saúde, landing pages e uma aplicação de telemedicina com React, Next.js e TypeScript.",
      "Para um curso de nutrição, construí um app que usa a API do Gemini para gerar dietas a partir do perfil informado pelo usuário.",
      "Usei App Router, Server Actions e SSR nos projetos Next.js, com componentes documentados no Storybook.",
      "Montei formulários tipados com React Hook Form e Zod e fluxos de autenticação e sessão.",
    ],
    results: [
      "Cerca de 30% menos requisições repetidas com TanStack Query.",
      "20 testes unitários e de integração, com cerca de 70% de cobertura nos módulos testados.",
    ],
    stack: ["React", "Next.js", "TypeScript", "Gemini API", "Zod", "Vitest"],
  },
  {
    period: "04/2023 – 10/2023",
    title: "Estagiário Front-End",
    company: "Aquabit",
    location: "Indaiatuba, SP",
    description: [
      "Desenvolvi listagens, filtros e dashboards de um sistema de piscicultura com React, TypeScript e MobX.",
      "Criei visualizações de dados operacionais com Recharts e ApexCharts e interfaces responsivas a partir do Figma.",
    ],
    results: ["Até 40% menos tempo de carregamento ao cortar requisições e renderizações desnecessárias."],
    stack: ["React", "TypeScript", "MobX", "Recharts", "Styled Components"],
  },
]
