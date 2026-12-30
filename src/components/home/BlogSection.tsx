import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { BlogCard } from "@/components/cards/BlogCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { blogPosts } from "@/data/blog";

export function BlogSection() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section id="blog" className="section-pad tone-paper">
      <div className="container-site">
        <div className="sec-head" data-reveal>
          <div className="sec-head-copy">
            <p className="eyebrow">
              <BookOpen className="ico" />
              Guides for parents
            </p>
            <SectionHeading
              reveal={false}
              className="mt-0"
              title="Clear advice before you hire a tutor"
              description="Practical reads on fees, boards, exam choices and how to tell whether tuition is helping."
            />
          </div>
          <Link href="/blog" className="view-link">
            Visit the blog
            <ArrowUpRight className="ico" />
          </Link>
        </div>

        <div className="blog-grid">
          {posts.map((post, index) => (
            <div
              key={post.slug}
              data-reveal="scale"
              style={{ "--reveal-delay": `${index * 80}ms` } as CSSProperties}
              className="h-full"
            >
              <BlogCard post={post} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
