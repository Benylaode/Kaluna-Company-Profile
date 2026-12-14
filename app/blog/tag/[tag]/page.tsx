import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Tag } from "lucide-react";
import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import CTA from "@/src/components/CTA";
import SectionPageJsonLd from "@/components/seo/SectionPageJsonLd";
import { BRAND } from "@/src/lib/seo";
import { getAllBlogTags, getBlogPostsByTag } from "@/lib/seo/blog";

interface BlogTagPageProps {
  params: Promise<{ tag: string }>;
}

export async function generateStaticParams() {
  return getAllBlogTags().map((tag) => ({ tag }));
}

export async function generateMetadata({
  params,
}: BlogTagPageProps): Promise<Metadata> {
  const { tag } = await params;
  const posts = getBlogPostsByTag(tag);

  if (!posts.length) {
    return {
      title: "Topic Not Found",
      robots: { index: false, follow: false },
    };
  }

  const title = `Topic: #${tag}`;
  const description = `Technical articles and Smart IoT engineering guides tagged with #${tag} from ${BRAND.name}.`;
  const path = `/blog/tag/${tag}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: BRAND.name,
      title: `${title} | ${BRAND.name}`,
      description,
      images: [
        {
          url: BRAND.heroImage.path,
          width: BRAND.heroImage.width,
          height: BRAND.heroImage.height,
          alt: `${BRAND.name} - ${title}`,
        },
      ],
    },
  };
}

export default async function BlogTagPage({ params }: BlogTagPageProps) {
  const { tag } = await params;
  const posts = getBlogPostsByTag(tag);

  if (!posts.length) {
    notFound();
  }

  const path = `/blog/tag/${tag}`;
  const title = `Topic: #${tag}`;
  const description = `Technical articles and Smart IoT engineering guides tagged with #${tag} from ${BRAND.name}.`;

  return (
    <main className="min-h-screen bg-[#FAFAFA] text-[#0E2A54] overflow-x-hidden">
      <SectionPageJsonLd
        id={`blog-tag-schema-${tag}`}
        path={path}
        name={title}
        description={description}
        pageType="CollectionPage"
        breadcrumbs={[
          { name: "Blog", path: "/blog" },
          { name: `#${tag}`, path },
        ]}
      />
      <Navbar />

      <section className="w-full bg-white pt-[112px] pb-12 md:pt-[132px] md:pb-14 border-b border-gray-100">
        <div className="kaluna-container">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1E88E5] hover:underline mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Blog Articles</span>
          </Link>
          <div className="flex items-center gap-2.5 mb-3">
            <Tag className="w-4 h-4 text-[#299EED]" />
            <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[#0E2A54]">
              Topic Cluster
            </span>
          </div>
          <h1 className="text-[30px] sm:text-[40px] font-semibold text-[#0E2A54]">
            #{tag}
          </h1>
          <p className="mt-3 text-base text-[#4B5563] max-w-2xl">
            {description}
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="kaluna-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {posts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 shadow-sm"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#EAF3FF] px-3 py-1 text-xs font-semibold text-[#1E88E5] mb-3">
                    {post.category}
                  </span>
                  <h2 className="text-xl font-semibold text-[#0E2A54]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#1E88E5] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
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
