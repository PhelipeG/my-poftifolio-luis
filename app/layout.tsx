import type { Metadata, Viewport } from "next"
import { Bricolage_Grotesque, Manrope } from "next/font/google"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { SmoothScroll } from "@/components/smooth-scroll"
import { profile } from "@/data/profile-data"
import "./globals.css"

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  variable: "--font-display",
})

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-sans",
})

const title = `${profile.name} | ${profile.role}`
const description =
  "Engenheiro de software com experiência em React Native, React, Next.js e Vue. Construo produtos web e mobile com IA: RAG, busca semântica e transcrição de áudio."

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  authors: [{ name: profile.name, url: profile.linkedin }],
  openGraph: {
    title,
    description,
    url: "/",
    locale: "pt_BR",
    type: "website",
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B0C",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body
        className={`${bricolage.variable} ${manrope.variable}`}
        suppressHydrationWarning
      >
        <SmoothScroll>
          <SpeedInsights />
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
