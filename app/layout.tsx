import type { Metadata } from "next"
import { Geist, Playfair_Display } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
})

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Galardones Arco de Marbella | Gala de los Premios",
  description:
    "La gala más prestigiosa de Marbella. Galardones Arco de Marbella reconoce la excelencia, el talento y la elegancia. Descubre galardonados, ediciones, actuaciones y galería.",
  keywords: [
    "Galardones Arco de Marbella",
    "premios Marbella",
    "gala Marbella",
    "galardonados",
    "alfombra roja",
  ],
  openGraph: {
    title: "Galardones Arco de Marbella",
    description: "La gala más prestigiosa de Marbella reconoce la excelencia y el talento.",
    type: "website",
  },
}

export const viewport = {
  themeColor: "#0a0a0a",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={`${geistSans.variable} ${playfair.variable} bg-background`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
