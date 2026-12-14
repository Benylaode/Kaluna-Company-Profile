import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, Tag } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import CTA from "@/src/components/CTA";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";
import { BRAND, SITE_URL } from "@/src/lib/seo";
import { getAllBlogPosts, getBlogPostBySlug } from "@/lib/seo/blog";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      robots: { index: false, follow: false },
    };
  }

  const path = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      siteName: BRAND.name,
      title: `${post.title} | ${BRAND.name}`,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | ${BRAND.name}`,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const path = `/blog/${post.slug}`;
  const canonicalUrl = `${SITE_URL}${path}`;
  const absoluteImage = post.coverImage.startsWith("http")
    ? post.coverImage
    : `${SITE_URL}${post.coverImage.startsWith("/") ? "" : "/"}${post.coverImage}`;

  const blogPostingNode = {
    "@type": "BlogPosting",
    "@id": `${canonicalUrl}#article`,
    headline: post.title,
    description: post.excerpt,
    image: absoluteImage,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    articleSection: post.category,
    keywords: post.tags.join(", "),
    inLanguage: "en-US",
    mainEntityOfPage: { "@id": `${canonicalUrl}#webpage` },
    author: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: BRAND.name,
    },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  return (
    <main className="min-h-screen bg-white text-[#0E2A54] overflow-x-hidden">
      <SectionPageJsonLd
        id={`blog-post-schema-${post.slug}`}
        path={path}
        name={post.title}
        description={post.excerpt}
        pageType="ItemPage"
        breadcrumbs={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path },
        ]}
        mainEntityId={`${canonicalUrl}#article`}
        extraGraph={[blogPostingNode]}
      />
      <Navbar />

      <article className="pt-[112px] pb-16 md:pt-[132px] md:pb-24">
        <div className="kaluna-container max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1E88E5] hover:underline mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blog</span>
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#64748B] mb-4">
            <span className="rounded-full bg-[#EAF3FF] px-3 py-1 font-semibold text-[#1E88E5]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {new Date(post.publishedAt).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {post.readingTime}
            </span>
          </div>

          <h1 className="text-[28px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#0E2A54]">
            {post.title}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4B5563]">
            {post.excerpt}
          </p>

          <div className="mt-8 space-y-8 border-t border-gray-100 pt-8">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-xl sm:text-2xl font-semibold text-[#0E2A54] mb-3">
                  {section.heading}
                </h2>
                <div className="space-y-4 text-base leading-relaxed text-[#374151]">
                  {section.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Tags & Related Pillar Links */}
          <div className="mt-10 pt-8 border-t border-gray-100 flex flex-col gap-6">
            <div className="flex flex-wrap items-center gap-2">
              <Tag className="w-4 h-4 text-[#64748B]" />
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blog/tag/${tag}`}
                  className="rounded-full border border-[#D7E6F8] bg-[#F8FBFF] px-3 py-1 text-xs font-medium text-[#0E2A54] hover:border-[#299EED] hover:text-[#1E88E5]"
                >
                  #{tag}
                </Link>
              ))}
            </div>

            <div className="rounded-2xl bg-[#F8FBFF] border border-[#D7E6F8] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E88E5]">
                  Explore Related Solutions
                </p>
                <p className="text-sm text-[#4B5563] mt-1">
                  See how Kaluna Technology implements this architecture in
                  production.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href={post.relatedWorkHref}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#D7E6F8] px-4 py-2 text-xs font-semibold text-[#0E2A54] hover:border-[#299EED]"
                >
                  <span>Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0E2A54] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B4A8B]"
                >
                  <span>View Packages</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </article>

      <CTA />
      <Footer />
    </main>
  );
}
