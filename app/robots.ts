import type { MetadataRoute } from "next"
import { portfolioData } from "@/lib/portfolio-data"

export default function robots(): MetadataRoute.Robots {
  const { personal } = portfolioData
  const baseUrl = personal.website

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  }
}
