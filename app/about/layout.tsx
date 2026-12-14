import type { Metadata } from "next"
import type { ReactNode } from "react"

const title = "About — Kelavath Balaji Naik"
const description = "Background, disciplines and career path of Kelavath Balaji Naik, Applied AI Engineer."

export const metadata: Metadata = {
  title: "About",
  description,
  openGraph: { title, description, images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph-image"] },
}

export default function Layout({ children }: { children: ReactNode }) {
  return children
}
