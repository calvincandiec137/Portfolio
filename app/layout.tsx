import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, VT323 } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" })
const vt323 = VT323({ weight: "400", subsets: ["latin"], variable: "--font-vt323" })

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-beryl-three-33.vercel.app"),
  title: "Faiz Khan — AI & Backend Engineer",
  description:
    "AI and backend engineer building RAG systems, multi-agent pipelines and scalable backend services.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable} ${vt323.variable}`}>
      <body className="font-mono antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
