export type ProjectCategory = "IA" | "Web" | "Mobile"

export interface ProjectLink {
  label: string
  href: string
}

export interface Project {
  title: string
  description: string
  image?: string
  categories: ProjectCategory[]
  links: ProjectLink[]
  stack: string[]
}

export interface FeaturedProject extends Project {
  image: string
  highlights: string[]
}

const github = "https://github.com/PhelipeG"
const images = "/images-projects"

export const featuredProjects: FeaturedProject[] = [
  {
    title: "Agentes IA",
    description:
      "Você grava uma aula ou reunião e depois faz perguntas sobre ela. A resposta sai do que foi dito no áudio, não do conhecimento geral do modelo. Feito durante a NLW, da Rocketseat.",
    highlights: [
      "O áudio é gravado em partes no navegador, transcrito pelo Gemini e convertido em embeddings.",
      "A pergunta é comparada com os trechos salvos por similaridade vetorial no PostgreSQL com pgvector.",
      "O prompt limita a resposta ao contexto encontrado e admite quando não há informação suficiente.",
    ],
    image: `${images}/agentes-ia.png`,
    categories: ["IA", "Web"],
    links: [
      { label: "Código do front-end", href: `${github}/agentes-ia-web` },
      { label: "Código da API", href: `${github}/backend-agentes-ia-nodejs` },
    ],
    stack: ["React", "TypeScript", "Fastify", "PostgreSQL", "pgvector", "Drizzle", "Gemini API"],
  },
  {
    title: "AliMeta",
    description:
      "MicroSaaS de nutrição no ar. O usuário responde a um questionário e recebe um plano alimentar gerado por IA, que pode acompanhar e ajustar.",
    highlights: [
      "Geração de dietas e receitas a partir de peso, objetivo e restrições alimentares.",
      "Chat para tirar dúvidas de alimentação e gráficos de progresso.",
      "Assinaturas com Stripe, autenticação com Better Auth e erros monitorados no Sentry.",
    ],
    image: `${images}/alimeta-saas.png`,
    categories: ["IA", "Web"],
    links: [{ label: "Abrir o AliMeta", href: "https://alimeta-saas.vercel.app" }],
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe", "Better Auth", "Sentry"],
  },
  {
    title: "Fleet",
    description:
      "App para controlar a saída e a chegada de veículos de uma frota. O motorista registra a placa e o motivo do uso e encerra o registro na devolução.",
    highlights: [
      "Histórico salvo no aparelho com Realm, um banco de dados local orientado a objetos.",
      "Login com conta Google e validação da placa antes de liberar a saída.",
      "Tela inicial mostra na hora se há um veículo em uso.",
    ],
    image: `${images}/fleet-app.png`,
    categories: ["Mobile"],
    links: [{ label: "Ver código", href: `${github}/fleet-app` }],
    stack: ["React Native", "Expo", "TypeScript", "Realm", "Google Sign-In", "Styled Components"],
  },
]

export const projects: Project[] = [
  {
    title: "RecomendaIA",
    description:
      "App que recomenda filmes e séries a partir de um pedido em texto livre. O Gemini sugere os títulos, e a API do TMDB traz pôsteres e trailers.",
    categories: ["IA", "Mobile"],
    links: [{ label: "Ver código", href: `${github}/RecomendaIA` }],
    stack: ["React Native", "Expo", "TypeScript", "Gemini API", "Async Storage"],
  },
  {
    title: "HealthCare",
    description:
      "Plataforma para clínicas: o paciente se cadastra e pede uma consulta, a equipe confirma ou cancela, e o aviso chega por SMS.",
    image: `${images}/healtcare.png`,
    categories: ["Web"],
    links: [{ label: "Ver código", href: `${github}/Plataforma-HealtCare` }],
    stack: ["Next.js", "TypeScript", "Appwrite", "Twilio", "React Hook Form", "Zod", "Sentry"],
  },
  {
    title: "Pizza Shop",
    description:
      "Painel administrativo de pizzaria para acompanhar pedidos e receita. Os testes rodam sobre uma API simulada, sem depender do back-end.",
    image: `${images}/pizzashop-web.png`,
    categories: ["Web"],
    links: [{ label: "Ver código", href: `${github}/Pizza-Shop-Web` }],
    stack: ["React", "TypeScript", "TanStack Query", "Recharts", "Playwright", "Vitest", "MSW"],
  },
  {
    title: "Cook",
    description:
      "Você marca os ingredientes que tem em casa e o app mostra o que dá para cozinhar com eles.",
    image: `${images}/cook-app-mobile.png`,
    categories: ["Mobile"],
    links: [{ label: "Ver código", href: `${github}/cookapp-reactnative` }],
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "Reanimated"],
  },
  {
    title: "SafeStock",
    description:
      "Controle de estoque para cadastrar produtos e acompanhar quantidades, feito em Vue 3 com estado centralizado no Pinia.",
    image: `${images}/safe-stock.png`,
    categories: ["Web"],
    links: [{ label: "Ver código", href: `${github}/safestock-vuejs-app` }],
    stack: ["Vue.js", "TypeScript", "Pinia", "Vue Router", "Zod", "Tailwind CSS"],
  },
  {
    title: "My Goals",
    description:
      "Metas financeiras no celular: crie um objetivo, registre depósitos e veja quanto falta. Os dados ficam no aparelho, em SQLite.",
    image: `${images}/mygoals.png`,
    categories: ["Mobile"],
    links: [{ label: "Ver código", href: `${github}/goals-app` }],
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Reanimated", "NativeWind"],
  },
  {
    title: "Pass In",
    description:
      "Inscrição em eventos pelo celular. O participante se cadastra e recebe uma credencial com QR code para apresentar na entrada.",
    image: `${images}/pass-in.png`,
    categories: ["Mobile"],
    links: [{ label: "Ver código", href: `${github}/pass-in-app-reactnative` }],
    stack: ["React Native", "Expo", "TypeScript", "Zustand", "Moti", "NativeWind"],
  },
  {
    title: "Gdelivery",
    description:
      "App de delivery que monta o carrinho e envia o pedido pronto para o WhatsApp do restaurante, sem exigir um sistema novo do lojista.",
    image: `${images}/gdelivery.png`,
    categories: ["Mobile"],
    links: [],
    stack: ["React Native", "Expo", "TypeScript", "Zustand", "Async Storage", "NativeWind"],
  },
  {
    title: "Planner.io",
    description:
      "Planejamento de viagens em grupo: defina destino e datas, convide participantes e organize as atividades de cada dia.",
    image: `${images}/planner-io.png`,
    categories: ["Web"],
    links: [{ label: "Ver código", href: `${github}/planner-io` }],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Axios"],
  },
  {
    title: "Web Carros",
    description:
      "Classificados de veículos em que o usuário publica anúncios com fotos e gerencia os próprios carros em uma área logada.",
    image: `${images}/webcarros.png`,
    categories: ["Web"],
    links: [{ label: "Ver código", href: `${github}/web-rtx-cars` }],
    stack: ["React", "TypeScript", "Firebase", "React Hook Form", "Zod", "Tailwind CSS"],
  },
  {
    title: "Coffee Delivery",
    description:
      "Loja de cafés com carrinho salvo no navegador e checkout com endereço e pagamento validados.",
    image: `${images}/coffe-web-delivery.png`,
    categories: ["Web"],
    links: [{ label: "Ver código", href: `${github}/coffee-app-web` }],
    stack: ["React", "TypeScript", "Zustand", "React Hook Form", "Zod", "Styled Components"],
  },
  {
    title: "Landing page de refrigerantes",
    description: "Página de produto com troca de sabores animada em Framer Motion.",
    image: `${images}/lading-page-sodas.png`,
    categories: ["Web"],
    links: [{ label: "Abrir a página", href: "https://landing-page-product-sodas.vercel.app" }],
    stack: ["React", "TypeScript", "Framer Motion", "Tailwind CSS"],
  },
  {
    title: "Iweather",
    description: "Previsão do tempo por cidade, com dados da API OpenWeather.",
    image: `${images}/iweather.png`,
    categories: ["Mobile"],
    links: [],
    stack: ["React Native", "Expo", "TypeScript", "Axios", "Jest"],
  },
  {
    title: "Teams",
    description: "Monta times para uma partida e guarda a pontuação de cada grupo no aparelho.",
    image: `${images}/teams-mobile.png`,
    categories: ["Mobile"],
    links: [{ label: "Ver código", href: `${github}/teams-app-reactnative` }],
    stack: ["React Native", "Expo", "TypeScript", "Styled Components", "Async Storage"],
  },
  {
    title: "MyContacts",
    description: "Agenda de contatos com busca por nome e ordenação, com API própria em Node.js.",
    image: `${images}/mycontacts.png`,
    categories: ["Web"],
    links: [
      { label: "Código do front-end", href: `${github}/mycontacts-frontend` },
      { label: "Código da API", href: `${github}/backend-nodejs-mycontacts` },
    ],
    stack: ["React", "JavaScript", "Styled Components", "Vite"],
  },
]
