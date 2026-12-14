import type { Metadata } from "next"
import type { ReactNode } from "react"

const title = "Experience — Kelavath Balaji Naik"
const description = "Roles, outcomes and invited guest lectures of Kelavath Balaji Naik."

export const metadata: Metadata = {
  title: "Experience",
  description,
  openGraph: { title, description, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
