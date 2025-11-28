import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Young Turtle | Quantitative Research",
  description: "A quantitative research firm focusing on Indian markets. Discipline. Patience. Precision.",
  keywords: "quantitative research, Indian markets, hedge fund, quant, algorithmic trading",
    generator: 'v0.app'
}

export const viewport = {
  themeColor: "#1A1A1A",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} font-sans antialiased bg-[#1A1A1A] text-[#E0E0E0]`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
