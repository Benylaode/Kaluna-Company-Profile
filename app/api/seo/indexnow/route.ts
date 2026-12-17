import { NextResponse } from "next/server";
import { getWorks } from "@/src/lib/actions";
import { SITE_URL } from "@/lib/seo/brand";
import { getCoreIndexNowUrls, submitToIndexNow } from "@/lib/seo/indexnow";

function isAuthorized(request: Request): boolean {
  const secret = process.env.INDEXNOW_SECRET?.trim();
  if (!secret) return true;

  const authHeader = request.headers.get("authorization");
  const tokenHeader = request.headers.get("x-indexnow-secret");
  return (
    authHeader === `Bearer ${secret}` ||
    tokenHeader === secret
  );
}

/**
 * POST /api/seo/indexnow
 * Body (optional): { "urls": ["/", "/works", ...], "includeWorks": true }
 */
export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      { ok: false, message: "Unauthorized" },
      { status: 401 }
    );
  }

  let body: { urls?: string[]; includeWorks?: boolean } = {};
  try {
    body = (await request.json()) as { urls?: string[]; includeWorks?: boolean };
  } catch {
    // Allow empty body to submit default core + works URLs
  }

  let urls = body.urls && body.urls.length > 0 ? body.urls : getCoreIndexNowUrls();

  if (body.includeWorks !== false && (!body.urls || body.urls.length === 0)) {
    try {
      const works = await getWorks();
      const workUrls = works
        .filter((work) => Boolean(work.slug))
        .map((work) => `${SITE_URL}/works/${work.slug}`);
      urls = [...urls, ...workUrls];
    } catch {
      // Proceed with core URLs if DB is unavailable
    }
  }

  const result = await submitToIndexNow(urls);
  return NextResponse.json(result, { status: result.ok ? 200 : result.status });
}
