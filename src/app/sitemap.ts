import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://estudiojuridicomazzeo.com.ar'
  const now = new Date()
  const routes: { url: string; priority: number }[] = [
    { url: `${base}/`, priority: 1.0 },
  ]

  return routes.map((r) => ({ url: r.url, lastModified: now, changeFrequency: 'weekly', priority: r.priority }))
}


