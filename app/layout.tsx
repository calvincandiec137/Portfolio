import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://faiz.engineer"),
  title: "Faiz Khan — AI & Backend Engineer",
  description: "AI & Backend Engineer building production-grade RAG systems and scalable backends.",
  openGraph: {
    title: "Faiz Khan — AI & Backend Engineer",
    description: "AI & Backend Engineer building production-grade RAG systems and scalable backends.",
    url: "https://faiz.engineer",
    siteName: "faiz.engineer",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faiz Khan — AI & Backend Engineer",
    description: "AI & Backend Engineer building production-grade RAG systems and scalable backends.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-mono antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
