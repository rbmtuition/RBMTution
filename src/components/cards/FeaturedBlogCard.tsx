import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { getBlogImage, type BlogPost } from "@/data/blog";

export function FeaturedBlogCard({ post }: { post: BlogPost }) {
  const image = getBlogImage(post.slug);

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="blog-feature group"
      aria-label={`Read the featured guide: ${post.title}`}
    >
      <div className="blog-feature-media">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          quality={60}
          sizes="(min-width: 900px) 55vw, 100vw"
        />
        <span className="blog-feature-flag">Featured guide</span>
      </div>

      <div className="blog-feature-body">
        <div className="blog-meta">
          <span className="blog-cat">{post.category}</span>
          <span>
            <CalendarDays className="ico" aria-hidden="true" />
            <time dateTime={post.date}>{post.displayDate}</time>
          </span>
          <span>
            <Clock3 className="ico" aria-hidden="true" />
            {post.readingTime}
          </span>
        </div>

        <h2>{post.title}</h2>
        <p>{post.excerpt}</p>

        <span className="blog-feature-cta">
          Read the guide
          <ArrowUpRight className="ico" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
