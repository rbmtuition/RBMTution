import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock3,
  GraduationCap,
  MessageCircle,
  MessagesSquare,
  Phone,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { BlogCard } from "@/components/cards/BlogCard";
import { FeaturedBlogCard } from "@/components/cards/FeaturedBlogCard";
import { FinalCta } from "@/components/home/FinalCta";
import { DirectoryHero } from "@/components/page/DirectoryHero";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogPosts } from "@/data/blog";
import { siteConfig } from "@/data/site";
import { absoluteUrl, breadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tuition Guides for Delhi NCR Parents",
  description:
    "Practical articles on home tuition, tutor fees, CBSE vs ICSE vs IB, JEE vs NEET and helping your child learn — written for parents in Delhi NCR.",
  path: "/blog",
  keywords: [
    "home tuition guide",
    "home tutor cost Delhi",
    "CBSE vs ICSE vs IB",
    "JEE vs NEET",
  ],
});

const readingMinutes = blogPosts.map((post) =>
  Number.parseInt(post.readingTime, 10),
);
const readRange = `${Math.min(...readingMinutes)}–${Math.max(...readingMinutes)}`;
const topicCount = new Set(blogPosts.map((post) => post.category)).size;

const startHere = [
  {
    icon: Users,
    title: "I'm choosing the right tutor",
    description:
      "Work out what your child needs, what to ask before hiring and how to judge progress once lessons start.",
    links: [
      {
        label: "Read the parent's guide",
        href: "/blog/home-tuition-delhi-ncr-parents-guide",
      },
      { label: "Explore tuition services", href: "/services" },
    ],
  },
  {
    icon: GraduationCap,
    title: "I'm comparing boards or exam paths",
    description:
      "Understand how boards differ and how to decide between engineering and medical preparation after Class 10.",
    links: [
      { label: "CBSE vs ICSE vs IB", href: "/blog/cbse-vs-icse-vs-ib" },
      { label: "JEE vs NEET", href: "/blog/jee-vs-neet-after-class-10" },
    ],
  },
  {
    icon: Wallet,
    title: "I'm planning costs or extra support",
    description:
      "See what drives home tutor fees in Delhi NCR and when additional learning support is worth considering.",
    links: [
      {
        label: "Home tutor fees guide",
        href: "/blog/home-tutor-cost-delhi-noida-gurgaon",
      },
      {
        label: "Signs a tutor could help",
        href: "/blog/signs-your-child-needs-a-tutor",
      },
      { label: "Browse subjects", href: "/subjects" },
    ],
  },
];

export default function BlogPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "RBM Tuition Blog",
    url: absoluteUrl("/blog"),
    publisher: { "@id": absoluteUrl("/#organization") },
    blogPost: blogPosts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: absoluteUrl(`/blog/${post.slug}`),
      datePublished: post.date,
      description: post.excerpt,
    })),
  };

  const [featuredPost, ...morePosts] = blogPosts;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            itemList,
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
            ]),
          ]),
        }}
      />

      <DirectoryHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Blog" },
        ]}
        chips={[
          { icon: BookOpen, label: `${blogPosts.length} parent guides` },
          { icon: Wallet, label: "Fees & planning" },
          { icon: GraduationCap, label: "Boards & exams" },
          { icon: Sparkles, label: "Practical answers" },
        ]}
        title={
          <>
            Practical guides for parents,{" "}
            <span className="text-gold-500">not search-engine filler</span>
          </>
        }
        description="Straight answers on choosing a tutor, understanding fees, comparing boards and deciding between JEE and NEET."
        image={{
          src: "/photos/blog-board-choice.avif",
          alt: "Open textbooks, notebooks and stationery laid out on a desk for study planning",
        }}
        topTag={{ icon: BookOpen, label: `${blogPosts.length} practical guides` }}
        bottomTag={{ icon: Clock3, label: `${readRange} min reads` }}
        stats={[
          {
            value: (
              <>
                <em>{blogPosts.length}</em> guides
              </>
            ),
            label: "Written for Delhi NCR parents",
          },
          {
            value: (
              <>
                <em>{topicCount}</em> topics
              </>
            ),
            label: "Fees, boards, exams & support",
          },
          {
            value: (
              <>
                <em>{readRange}</em> min
              </>
            ),
            label: "Short, practical reads",
          },
          {
            value: (
              <>
                <em>₹0</em> to read
              </>
            ),
            label: "No sign-up or paywall",
          },
        ]}
      />

      <section className="section-pad">
        <div className="container-site">
          <div className="sec-head" data-reveal>
            <div className="sec-head-copy">
              <p className="eyebrow">
                <BookOpen className="ico" />
                Latest articles
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="Read before you book a tutor"
                description="Short, practical reads based on the questions families ask us most often."
              />
            </div>
            <a href={siteConfig.phoneHref} className="view-link">
              <Phone className="ico" aria-hidden="true" />
              Ask a question
            </a>
          </div>

          <div data-reveal="fade">
            <FeaturedBlogCard post={featuredPost} />
          </div>

          {morePosts.length ? (
            <div className="blog-grid blog-grid-rest">
              {morePosts.map((post, index) => (
                <div
                  key={post.slug}
                  data-reveal="scale"
                  style={
                    { "--reveal-delay": `${index * 70}ms` } as CSSProperties
                  }
                  className="h-full"
                >
                  <BlogCard post={post} />
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      <section className="section-lean tone-cream">
        <div className="container-site">
          <div className="sec-head" data-reveal>
            <div className="sec-head-copy">
              <p className="eyebrow">
                <Sparkles className="ico" />
                Start here
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="Start with what you need"
                description="Three common questions parents arrive with, and the guides that answer them."
              />
            </div>
          </div>

          <div className="blog-start-grid">
            {startHere.map(({ icon: Icon, title, description, links }, index) => (
              <div
                key={title}
                className="blog-start-card"
                data-reveal="scale"
                style={
                  { "--reveal-delay": `${index * 70}ms` } as CSSProperties
                }
              >
                <span className="blog-start-ico" aria-hidden="true">
                  <Icon className="h-5 w-5" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
                <ul>
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>
                        {link.label}
                        <ArrowUpRight className="ico" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            id="ask"
            className="catalog-help blog-help-strip"
            data-reveal="fade"
          >
            <div className="catalog-help-copy">
              <span className="catalog-help-ico" aria-hidden="true">
                <MessagesSquare className="ico" />
              </span>
              <div>
                <h3>Still not sure where to start?</h3>
                <p>
                  Tell us your child&rsquo;s class, subject and locality. We
                  will recommend the right next step and arrange a free demo
                  class at home or online.
                </p>
              </div>
            </div>
            <div className="catalog-help-actions">
              <EnquireLink href="/#enquire" className="btn-gold">
                Book a free demo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </EnquireLink>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
