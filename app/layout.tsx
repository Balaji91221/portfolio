import { siteUrl } from "@/lib/site-url"
import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const siteName = "Kelavath Balaji Naik"
const description =
  "Applied AI Engineer building production voice AI, RAG, LLM infrastructure, MCP tooling and multi-agent systems."

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: `${siteName} — Applied AI Engineer`,
    template: `%s — ${siteName}`,
  },
  description,
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    siteName,
    title: `${siteName} — Applied AI Engineer`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} — Applied AI Engineer`,
    description,
    images: ["/opengraph-image"],
    creator: "@KkBalaji91221",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-3 focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <div className="min-h-screen bg-background text-foreground relative">
            <Navigation />
            <main id="main" tabIndex={-1} className="outline-none">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
