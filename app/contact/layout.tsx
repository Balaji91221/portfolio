import type { Metadata } from "next"
import type { ReactNode } from "react"

const title = "Contact — Kelavath Balaji Naik"
const description = "Get in touch with Kelavath Balaji Naik about AI, LLM and full-stack work."

export const metadata: Metadata = {
  title: "Contact",
  description,
  openGraph: { title, description, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
