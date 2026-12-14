import { NextResponse } from "next/server";
import { SITE_URL, submitToIndexNow } from "../../../../lib/seo/indexnow";
import { SITE_NAVIGATION_ITEMS } from "../../../../src/lib/seo";
import { getAllBlogPosts } from "../../../../lib/seo/blog";

const canonicalUrls = [
  `${SITE_URL}/`,
  ...SITE_NAVIGATION_ITEMS.map((item) => `${SITE_URL}${item.href}`),
  `${SITE_URL}/works/myboss-iot-system`,
  `${SITE_URL}/works/industrial-automation-edge`,
  `${SITE_URL}/works/smart-facility-energy`,
  `${SITE_URL}/works/myboss-logistics-fleet-management`,
  `${SITE_URL}/works/smart-machinery-telemetry`,
  `${SITE_URL}/works/smart-device-ecosystem`,
  ...getAllBlogPosts().map((post) => `${SITE_URL}/blog/${post.slug}`),
];

export async function POST(request: Request) {
  let urls = canonicalUrls;

  try {
    const body = await request.json();
    if (Array.isArray(body?.urls) && body.urls.length > 0) {
      urls = body.urls;
    }
  } catch {
    // Empty body intentionally submits the canonical priority set.
  }

  const result = await submitToIndexNow(urls);

  return NextResponse.json(
    { ...result, submittedCount: urls.length },
    { status: result.success ? 200 : result.status }
  );
}

export async function GET() {
  return NextResponse.json({
    status: "IndexNow endpoint ready",
    siteUrl: SITE_URL,
    canonicalCount: canonicalUrls.length,
  });
}
