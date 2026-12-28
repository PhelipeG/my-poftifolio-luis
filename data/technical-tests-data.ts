import type { ProjectLink } from "./projects-data"

export interface TechnicalTest {
  title: string
  position: string
  description: string
  image: string
  imageFit?: "cover" | "contain"
  links: ProjectLink[]
  technologies: string[]
}

const github = "https://github.com/PhelipeG"
const images = "/images-projects"

export const technicalTestsData: TechnicalTest[] = [
  {
    title: "Fitness Tracker com chat de IA",
    position: "Desenvolvedor Mobile Fullstack",
    description:
      "Registro de atividades físicas com login JWT e um assistente que responde dúvidas de treino usando o Gemini. A API em NestJS é documentada com Swagger.",
    image: `${images}/fitnessApp.png`,
    links: [{ label: "Código do app e da API", href: `${github}/teste-fullstack-mobile` }],
    technologies: ["React Native", "Expo", "NestJS", "Prisma", "PostgreSQL", "Gemini API"],
  },
  {
    title: "CDC Bank",
    position: "Desenvolvedor Mobile, Banco CDC",
    description:
      "App para parceiros de um banco: busca e cadastro de clientes PF e PJ, transferência com validação de saldo e comprovante em PDF.",
    image: `${images}/cdc-mobile.png`,
    imageFit: "contain",
    links: [{ label: "Ver código", href: `${github}/Cdc-Bank-ReactNative` }],
    technologies: ["React Native", "Expo", "TypeScript", "React Navigation", "FlashList", "Zod"],
  },
  {
    title: "Smarti E-commerce",
    position: "Desenvolvedor Front-End Pleno, Grupo Smarti",
    description:
      "Loja em Nuxt 4 com filtros, carrinho persistente, histórico de pedidos e tema claro e escuro. Tem mais de 30 testes unitários.",
    image: `${images}/smarti-ecommerce.png`,
    links: [
      { label: "Abrir a loja", href: "https://smarti-web-ecommerce.vercel.app" },
      { label: "Ver código", href: `${github}/smarti-web-ecommerce` },
    ],
    technologies: ["Nuxt 4", "Vue.js", "TypeScript", "Pinia", "TanStack Query", "Vitest"],
  },
  {
    title: "Gestão de vagas e candidatos",
    position: "Desenvolvedor Front-End Pleno, Peixe 30",
    description:
      "Cadastro de vagas e uma pontuação de compatibilidade que compara habilidades e experiência de cada candidato com a vaga.",
    image: `${images}/gestao-vagas.png`,
    links: [
      { label: "Abrir o sistema", href: "https://peixe30-sistemas-vagas.vercel.app" },
      { label: "Código do front-end", href: `${github}/frontend-peixe30-sistemas-vagas` },
      { label: "Código da API", href: `${github}/backend-peixe30-gestao-vagas` },
    ],
    technologies: ["Next.js", "TypeScript", "Fastify", "Prisma", "MongoDB", "Shadcn UI"],
  },
  {
    title: "Gestão de leads",
    position: "Desenvolvedor Full Stack, Logik",
    description:
      "Formulário público que registra a origem da campanha (UTM, Google e Meta) e um painel com busca, edição e exportação em CSV.",
    image: `${images}/logik-gestao-leads.png`,
    imageFit: "contain",
    links: [
      { label: "Abrir o sistema", href: "https://logik-manager-lead-web.vercel.app" },
      { label: "Código do front-end", href: `${github}/logik-manager-lead-web` },
      { label: "Código da API", href: `${github}/logik-manager-lead-backend` },
    ],
    technologies: ["Next.js", "TypeScript", "React Hook Form", "Zod", "Google Tag Manager"],
  },
  {
    title: "E-commerce web e mobile",
    position: "Desenvolvedor Fullstack Júnior",
    description:
      "Uma API em NestJS reúne produtos de dois fornecedores e atende a loja web em React e um app mobile, com filtros, carrinho e checkout.",
    image: `${images}/webEcommerce.png`,
    links: [{ label: "Código da web, do app e da API", href: `${github}/teste-tecnico-fullstack` }],
    technologies: ["React", "NestJS", "Prisma", "TanStack Query", "Vitest"],
  },
]
