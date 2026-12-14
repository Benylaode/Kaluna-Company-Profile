import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import CTA from "@/src/components/CTA";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";
import { BRAND, SITE_URL } from "@/src/lib/seo";
import { getAllBlogPosts, getAllBlogTags } from "@/lib/seo/blog";

const pageTitle = "Blog";
const description =
  "Read technical insights, architecture guides, and industry playbooks on Smart IoT, MQTT telemetry, and industrial edge computing.";

export const metadata: Metadata = {
  title: pageTitle,
  description,
  keywords: [
    "Smart IoT Blog",
    "Industrial Telemetry Insights",
    "MQTT Architecture Guide",
    "MyBOS Fleet Telemetry",
    "Kaluna Technology Blog",
  ],
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    url: "/blog",
    siteName: BRAND.name,
    title: `${pageTitle} | ${BRAND.name}`,
    description,
    images: [
      {
        url: BRAND.heroImage.path,
        width: BRAND.heroImage.width,
        height: BRAND.heroImage.height,
        alt: `${BRAND.name} - ${pageTitle}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${pageTitle} | ${BRAND.name}`,
    description,
    images: [BRAND.heroImage.path],
  },
};

export default function BlogIndexPage() {
  const posts = getAllBlogPosts();
  const tags = getAllBlogTags();

  const blogGraphNode = {
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    name: `${BRAND.name} Insights & Engineering Blog`,
    description,
    url: `${SITE_URL}/blog`,
    publisher: { "@id": `${SITE_URL}/#organization` },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${SITE_URL}/blog/${post.slug}#article`,
      headline: post.title,
      url: `${SITE_URL}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
    })),
  };

  return (
    <main className="min-h-screen bg-[#FAFAFA] text-[#0E2A54] overflow-x-hidden">
      <SectionPageJsonLd
        id="blog-index-schema"
        path="/blog"
        name={pageTitle}
        description={description}
        pageType="CollectionPage"
        mainEntityId={`${SITE_URL}/blog#blog`}
        extraGraph={[blogGraphNode]}
      />
      <Navbar />

      <section className="w-full bg-white pt-[112px] pb-12 md:pt-[132px] md:pb-16 border-b border-gray-100">
        <div className="kaluna-container">
          <div className="max-w-3xl">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="h-3.5 w-[2.5px] rounded-full bg-[#299EED]" />
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0E2A54]">
                Engineering Insights &amp; Topic Clusters
              </span>
            </div>
            <h1 className="text-[32px] sm:text-[42px] lg:text-[50px] font-semibold leading-[1.12] tracking-[-0.025em] text-[#0E2A54]">
              Blog
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#4B5563]">
              Deep-dive engineering playbooks on Smart IoT System architecture,
              MyBOS fleet telemetry, industrial edge computing, and energy
              sub-metering.
            </p>
          </div>

          {/* Topic Tag Pills */}
          <div className="mt-8 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#64748B] mr-1">
              <Tag className="w-3.5 h-3.5" />
              Topics:
            </span>
            {tags.map((tag) => (
              <Link
                key={tag}
                href={`/blog/tag/${tag}`}
                className="rounded-full border border-[#D7E6F8] bg-[#F8FBFF] px-3.5 py-1.5 text-xs font-medium text-[#0E2A54] transition-colors hover:border-[#299EED] hover:bg-[#EAF3FF] hover:text-[#1E88E5]"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="kaluna-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="group flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B] mb-4">
                    <span className="rounded-full bg-[#EAF3FF] px-3 py-1 font-semibold text-[#1E88E5]">
                      {post.category}
                    </span>
                    <div className="flex items-center gap-4">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {new Date(post.publishedAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readingTime}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-semibold leading-snug text-[#0E2A54] group-hover:text-[#1E88E5] transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>

                  <p className="mt-3 text-sm sm:text-base text-[#4B5563] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 3).map((tag) => (
                      <Link
                        key={tag}
                        href={`/blog/tag/${tag}`}
                        className="text-xs font-medium text-[#64748B] hover:text-[#1E88E5]"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E88E5] hover:underline"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA />
      <Footer />
    </main>
  );
}
