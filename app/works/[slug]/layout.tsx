import type { Metadata } from "next";
import { getWorkBySlug } from "../../../src/lib/actions";
import JsonLd from "@/src/components/JsonLd";
import { buildBreadcrumbJsonLd, SITE_NAME, SITE_URL } from "@/src/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);

  if (!work) {
    return {
      title: "Case Study Not Found",
      robots: { index: false, follow: false },
    };
  }

  const path = `/works/${slug}`;
  const title = work.title;
  const description =
    work.desc ||
    `${work.title} — Smart IoT System and industrial telemetry case study by ${SITE_NAME}.`;
  const image = work.images?.[0] || "/seo/kaluna-og.jpg";

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: "article",
      url: path,
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SITE_NAME}`,
      description,
      images: [image],
    },
  };
}

export default async function WorkDetailLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}>) {
  const { slug } = await params;
  const work = await getWorkBySlug(slug);

  if (!work) return children;

  const path = `/works/${slug}`;
  const canonicalUrl = `${SITE_URL}${path}`;
  const image = work.images?.[0];
  const absoluteImage = image
    ? image.startsWith("http")
      ? image
      : `${SITE_URL}${image.startsWith("/") ? "" : "/"}${image}`
    : `${SITE_URL}/seo/kaluna-og.jpg`;

  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Our Works", path: "/works" },
    { name: work.title, path },
  ]);

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumb,
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: `${work.title} | ${SITE_NAME}`,
        description: work.desc,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        mainEntity: { "@id": `${canonicalUrl}#project` },
        breadcrumb: { "@id": `${canonicalUrl}#breadcrumb` },
        inLanguage: "en-US",
      },
      {
        "@type": "CreativeWork",
        "@id": `${canonicalUrl}#project`,
        url: canonicalUrl,
        name: work.title,
        description: work.desc,
        image: absoluteImage,
        genre: work.category,
        dateCreated: work.created_at,
        creator: { "@id": `${SITE_URL}/#organization` },
        publisher: { "@id": `${SITE_URL}/#organization` },
        isPartOf: { "@id": `${SITE_URL}/works#webpage` },
      },
    ],
  };

  return (
    <>
      <JsonLd id={`work-schema-${slug}`} data={data} />
      {children}
    </>
  );
}
