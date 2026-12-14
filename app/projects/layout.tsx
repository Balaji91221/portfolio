import type { Metadata } from "next"
import type { ReactNode } from "react"

const title = "Projects — Kelavath Balaji Naik"
const description = "Selected AI, LLM and full-stack projects by Kelavath Balaji Naik."

export const metadata: Metadata = {
  title: "Projects",
  description,
  openGraph: { title, description, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
