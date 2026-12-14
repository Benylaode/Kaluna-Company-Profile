import type { MetadataRoute } from "next";
import { getWorks, getTeam } from "../src/lib/actions";
import { SITE_URL, SITE_NAVIGATION_ITEMS } from "../src/lib/seo";
import { getAllBlogPosts, getAllBlogTags, slugify } from "../lib/seo/blog";

// Regenerate hourly so newly added works or team members show up without a redeploy.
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
    },
  ];

  const pillarRoutes: MetadataRoute.Sitemap = SITE_NAVIGATION_ITEMS.map(
    (item) => ({
      url: `${SITE_URL}${item.href}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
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

  const blogPostRoutes: MetadataRoute.Sitemap = getAllBlogPosts().map(
    (post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.publishedAt),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: [toAbsoluteUrl(post.coverImage)],
    })
  );

  const blogTagRoutes: MetadataRoute.Sitemap = getAllBlogTags().map((tag) => ({
    url: `${SITE_URL}/blog/tag/${tag}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  let teamRoutes: MetadataRoute.Sitemap = [];
  try {
    const team = await getTeam();
    teamRoutes = team.map((member) => ({
      url: `${SITE_URL}/who-we-are/${slugify(member.full_name)}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    }));
  } catch {
    // Keep shipping static routes if DB is unavailable at build time.
  }

  return [
    ...homeRoute,
    ...pillarRoutes,
    ...workRoutes,
    ...blogPostRoutes,
    ...blogTagRoutes,
    ...teamRoutes,
  ];
}
