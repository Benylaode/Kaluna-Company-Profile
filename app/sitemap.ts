import type { MetadataRoute } from "next";
import { getWorks } from "../src/lib/actions";
import { BRAND, SITE_URL } from "@/lib/seo/brand";
import { SITE_NAVIGATION_ITEMS } from "../src/lib/seo";

// Regenerate hourly so newly added works show up without a redeploy.
export const revalidate = 3600;

function toAbsoluteUrl(src: string): string {
  if (/^https?:\/\//i.test(src)) return src;
  return `${SITE_URL}${src.startsWith("/") ? "" : "/"}${src}`;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const homeRoute: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        BRAND.heroImage.url,
        BRAND.logo.url,
        toAbsoluteUrl("/image/iot/scalable-systems-iot.webp"),
      ],
    },
  ];

  const pillarRoutes: MetadataRoute.Sitemap = SITE_NAVIGATION_ITEMS.map(
    (item) => ({
      url: `${SITE_URL}${item.href}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [BRAND.heroImage.url],
    })
  );

  let workRoutes: MetadataRoute.Sitemap = [];
  try {
    const works = await getWorks();
    workRoutes = works
      .filter((work) => Boolean(work.slug))
      .map((work) => {
        const parsed = work.created_at ? new Date(work.created_at) : null;
        return {
          url: `${SITE_URL}/works/${work.slug}`,
          lastModified:
            parsed && !Number.isNaN(parsed.getTime()) ? parsed : now,
          changeFrequency: "monthly" as const,
          priority: 0.7,
          images: (work.images ?? []).slice(0, 10).map(toAbsoluteUrl),
        };
      });
  } catch {
    // Keep shipping static routes if DB is unavailable at build time.
  }

  return [...homeRoute, ...pillarRoutes, ...workRoutes];
}
