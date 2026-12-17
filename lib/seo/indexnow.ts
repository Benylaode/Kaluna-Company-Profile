import { SITE_URL } from "@/lib/seo/brand";
import { SITE_NAVIGATION_ITEMS } from "@/src/lib/seo";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

export interface IndexNowResult {
  ok: boolean;
  status: number;
  submittedUrls: string[];
  message: string;
}

/**
 * Returns the default canonical URL list (Homepage + all 4 pillar pages).
 */
export function getCoreIndexNowUrls(): string[] {
  return [
    `${SITE_URL}/`,
    ...SITE_NAVIGATION_ITEMS.map((item) => `${SITE_URL}${item.href}`),
  ];
}

/**
 * Normalizes relative paths or absolute URLs to canonical production SITE_URL.
 */
export function normalizeIndexNowUrls(urls: string[]): string[] {
  const host = new URL(SITE_URL).host;
  const unique = new Set<string>();

  for (const raw of urls) {
    const trimmed = raw.trim();
    if (!trimmed) continue;

    try {
      if (trimmed.startsWith("/")) {
        unique.add(`${SITE_URL}${trimmed === "/" ? "/" : trimmed}`);
      } else {
        const parsed = new URL(trimmed);
        if (parsed.host === host) {
          unique.add(parsed.toString());
        }
      }
    } catch {
      // Ignore invalid URL entries
    }
  }

  return Array.from(unique);
}

/**
 * Submits URLs to IndexNow using the canonical SITE_URL from lib/seo/brand.ts.
 */
export async function submitToIndexNow(
  urls?: string[]
): Promise<IndexNowResult> {
  const apiKey = process.env.INDEXNOW_API_KEY?.trim();
  const targetUrls = normalizeIndexNowUrls(
    urls && urls.length > 0 ? urls : getCoreIndexNowUrls()
  );

  if (!apiKey) {
    return {
      ok: false,
      status: 500,
      submittedUrls: targetUrls,
      message:
        "INDEXNOW_API_KEY is not configured. Set INDEXNOW_API_KEY in environment variables and host /<INDEXNOW_API_KEY>.txt in public/.",
    };
  }

  if (targetUrls.length === 0) {
    return {
      ok: false,
      status: 400,
      submittedUrls: [],
      message: "No valid canonical URLs provided for IndexNow submission.",
    };
  }

  const host = new URL(SITE_URL).host;
  const keyLocation = `${SITE_URL}/${apiKey}.txt`;

  const response = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
    body: JSON.stringify({
      host,
      key: apiKey,
      keyLocation,
      urlList: targetUrls,
    }),
  });

  const ok = response.status === 200 || response.status === 202;

  return {
    ok,
    status: response.status,
    submittedUrls: targetUrls,
    message: ok
      ? `Successfully submitted ${targetUrls.length} URL(s) to IndexNow.`
      : `IndexNow responded with HTTP ${response.status}.`,
  };
}
