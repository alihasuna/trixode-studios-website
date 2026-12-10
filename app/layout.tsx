import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter, Space_Grotesk, Montserrat, Cormorant_Garamond } from "next/font/google"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/providers/ThemeProvider"
import ClientEffects from "@/components/providers/ClientEffects"
import { professionalServiceSchema, websiteSchema } from "@/lib/schemas"
import "../styles/globals.css"

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--font-inter" })
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], variable: "--font-space-grotesk" })
const montserrat = Montserrat({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700", "800", "900"], variable: "--font-montserrat" })
// Editorial serif — scoped exclusively to the Delprado concept-mock canvas (.delprado-canvas). Never used in Trixode chrome.
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400", "500", "600", "700"], style: ["normal", "italic"], variable: "--font-cormorant" })
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  process.env.NEXT_PUBLIC_BASE_URL ||
  "https://www.trixode-studios.com"

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Trixode Studios | AI agent products and creative studio",
    template: "%s | Trixode Studios",
  },
  description:
    "Trixode Studios builds AI agent products, including Morphika, and designs websites, brands and product interfaces. Victoria, BC.",
  keywords:
    "Trixode Studios, Trixode Lab, Trixode Creative, Morphika, AI agent products, AI agent memory, MCP, AI agents Victoria BC, creative studio Victoria BC, web design Victoria BC",
  authors: [{ name: "Trixode Studios" }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
    apple: "/favicon.svg",
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Trixode Studios | AI agent products and creative studio",
    description:
      "We build AI agent products like Morphika, and design the interfaces people use them through.",
    type: "website",
    locale: "en_CA",
    url: siteUrl,
    siteName: "Trixode Studios",
    images: [
      {
        url: "/og/studio.png",
        width: 1200,
        height: 630,
        alt: "Trixode Studios, AI agent products and creative studio in Victoria, BC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Trixode Studios | AI agent products and creative studio",
    description:
      "We build AI agent products like Morphika, and design the interfaces people use them through.",
    images: ["/og/studio.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  generator: "Next.js",
  other: {
    "geo.region": "CA-BC",
    "geo.placename": "Victoria",
    "geo.position": "48.4284;-123.3656",
    ICBM: "48.4284, -123.3656",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${montserrat.variable} ${cormorant.variable} ${inter.className}`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(professionalServiceSchema),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />
        <ThemeProvider>
          <ClientEffects />
          {children}
        </ThemeProvider>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  )
}
