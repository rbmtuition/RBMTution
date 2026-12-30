import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Phone,
} from "lucide-react";
import { BlogCard } from "@/components/cards/BlogCard";
import { FinalCta } from "@/components/home/FinalCta";
import { PageHero } from "@/components/page/PageHero";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  blogPosts,
  getBlogImage,
  getPost,
  getRelatedPosts,
} from "@/data/blog";
import { blogContent } from "@/data/blogContent";
import { siteConfig } from "@/data/site";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildPageMetadata,
} from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

function sectionId(heading: string) {
  return `section-${heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };

  const path = `/blog/${post.slug}`;
  const base = buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path,
    keywords: [post.category.toLowerCase(), ...post.tags, "home tuition Delhi NCR"],
  });

  return {
    ...base,
    openGraph: {
      type: "article",
      url: path,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: [siteConfig.name],
      section: post.category,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  const article = blogContent[slug];

  if (!post || !article) notFound();

  const path = `/blog/${post.slug}`;
  const image = getBlogImage(post.slug);
  const related = getRelatedPosts(post, 3);
  const sections = article.sections.map((section) => ({
    ...section,
    id: sectionId(section.heading),
  }));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: absoluteUrl(path),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(path),
    },
    datePublished: post.date,
    dateModified: post.date,
    articleSection: post.category,
    inLanguage: "en-IN",
    keywords: post.tags.join(", "),
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: { "@id": absoluteUrl("/#organization") },
    image: [absoluteUrl("/opengraph-image")],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            articleSchema,
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: post.title, path },
            ]),
          ]),
        }}
      />

      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        meta={`${post.displayDate} · ${post.readingTime} · By RBM Tuition`}
        showCta={false}
        image={{ src: image.src, alt: image.alt }}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog", href: "/blog" },
          { label: post.title },
        ]}
      />

      <section className="section-pad">
        <div className="container-site">
          <div className="blog-article-layout">
            <article className="blog-article">
              <details className="blog-toc-mobile">
                <summary>
                  <BookOpen className="ico" aria-hidden="true" />
                  In this article
                </summary>
                <nav aria-label="Article sections">
                  <ol>
                    {sections.map((section) => (
                      <li key={section.id}>
                        <a href={`#${section.id}`}>{section.heading}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </details>

              <div className="blog-article-body">
                {article.intro.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="blog-lead">
                    {paragraph}
                  </p>
                ))}

                <div className="blog-takeaways">
                  <p className="blog-takeaways-title">Key takeaways</p>
                  <ul>
                    {article.takeaways.map((item) => (
                      <li key={item}>
                        <CheckCircle2
                          className="ico"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {sections.map((section) => (
                  <section
                    key={section.id}
                    id={section.id}
                    className="blog-section scroll-mt-24"
                  >
                    <h2>{section.heading}</h2>
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))}
                    {section.bullets ? (
                      <ul className="blog-bullets">
                        {section.bullets.map((bullet) => (
                          <li key={bullet}>
                            <CheckCircle2
                              className="ico"
                              aria-hidden="true"
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </section>
                ))}
              </div>

              <div className="blog-author-row">
                <div>
                  <p>Written by the RBM Tuition team</p>
                  <p>
                    Based on questions families ask us across Delhi NCR.
                  </p>
                </div>
                <Link href="/blog" className="blog-text-link">
                  Back to all articles
                </Link>
              </div>

              <div
                className="catalog-help blog-next-step"
                data-reveal="fade"
              >
                <div className="catalog-help-copy">
                  <span className="catalog-help-ico" aria-hidden="true">
                    <Phone className="ico" />
                  </span>
                  <div>
                    <h3>Want help applying this to your child?</h3>
                    <p>
                      Share the class, subject and locality. We will suggest a
                      tutor and arrange a free demo class at home or online.
                    </p>
                  </div>
                </div>
                <div className="catalog-help-actions">
                  <EnquireLink href="/#enquire" className="btn-gold">
                    Book a free demo
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </EnquireLink>
                  <a
                    href={siteConfig.phoneHref}
                    className="btn-ghost-light"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.phone}
                  </a>
                </div>
              </div>
            </article>

            <aside className="blog-article-aside" aria-label="Article sidebar">
              <nav className="blog-toc" aria-label="Article sections">
                <p className="blog-toc-title">
                  <BookOpen className="ico" aria-hidden="true" />
                  In this article
                </p>
                <ol>
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>{section.heading}</a>
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="blog-side-cta">
                <p className="blog-side-cta-kicker">Free demo class</p>
                <p className="blog-side-cta-title">
                  Want a tutor who fits your child?
                </p>
                <p className="blog-side-cta-copy">
                  Share the class, subject and locality — we will match a
                  verified tutor.
                </p>
                <EnquireLink
                  href="/#enquire"
                  className="btn-gold blog-side-cta-btn"
                >
                  Book a free demo
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </EnquireLink>
                <a
                  href={siteConfig.phoneHref}
                  className="blog-side-cta-phone"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.phone}
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-pad tone-cream">
        <div className="container-site">
          <div className="sec-head" data-reveal>
            <div className="sec-head-copy">
              <p className="eyebrow">
                <BookOpen className="ico" />
                Keep reading
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="More guides for parents"
                description="Practical next reads based on the questions families ask us."
              />
            </div>
            <Link href="/blog" className="view-link">
              All articles
              <ArrowUpRight className="ico" aria-hidden="true" />
            </Link>
          </div>

          <div className="blog-grid">
            {related.map((item, index) => (
              <div
                key={item.slug}
                data-reveal="scale"
                style={
                  { "--reveal-delay": `${index * 70}ms` } as CSSProperties
                }
                className="h-full"
              >
                <BlogCard post={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
