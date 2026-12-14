import type { MetadataRoute } from "next"

import { siteUrl } from "@/lib/site-url"

const routes = ["/", "/projects", "/about", "/experience", "/contact"]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return routes.map((route) => ({
    url: new URL(route, siteUrl).href,
    lastModified,
  }))
}
