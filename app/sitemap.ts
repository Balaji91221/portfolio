import { labs } from "@/lib/labs"
import type { MetadataRoute } from "next"

import { siteUrl } from "@/lib/site-url"

const routes = ["/", "/projects", "/about", "/experience", "/contact", ...labs.map(lab => "/lab/" + lab.slug)]

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return routes.map((route) => ({
    url: new URL(route, siteUrl).href,
    lastModified,
  }))
}
