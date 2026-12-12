import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Poppins } from "next/font/google"
import "./globals.css"
import { SITE_URL, SITE_NAME, SITE_DESCRIPTION } from "@/lib/site"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["300", "400", "500", "600", "700"],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FA Editorial - IPES FA",
    template: "%s | FA Editorial",
  },
  description: SITE_DESCRIPTION,
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "FA Editorial",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: "/logoA.png",
    apple: "/logoA.png",
  },
  // Valores por defecto (los usa la home). Cada página define los suyos con pageMetadata() de lib/site.ts.
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "/",
    title: "FA Editorial - IPES FA",
    description: SITE_DESCRIPTION,
    siteName: SITE_NAME,
  },
  twitter: {
    card: "summary",
    title: "FA Editorial - IPES FA",
    description: SITE_DESCRIPTION,
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#E6D690",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable} antialiased`}>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="FA Editorial" />
        <meta name="application-name" content="FA Editorial" />
        <meta name="msapplication-TileColor" content="#E6D690" />
        <meta name="msapplication-tap-highlight" content="no" />
      </head>
      <body className="font-poppins">
        {/* Visible solo al navegar con teclado (Tab): permite saltear el menú */}
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-lg focus:bg-[#E6D690] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-black focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-black"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  )
}
