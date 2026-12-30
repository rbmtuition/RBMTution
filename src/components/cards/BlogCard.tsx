import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CalendarDays, Clock3 } from "lucide-react";
import { getBlogImage, type BlogPost } from "@/data/blog";

export function BlogCard({ post }: { post: BlogPost }) {
  const image = getBlogImage(post.slug);

  return (
    <Link href={`/blog/${post.slug}`} className="blog-card group">
      <div className="blog-thumb">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          quality={55}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className="blog-body">
        <div className="blog-meta">
          <span className="blog-cat">{post.category}</span>
          <span>
            <CalendarDays className="ico" />
            <time dateTime={post.date}>{post.displayDate}</time>
          </span>
          <span>
            <Clock3 className="ico" />
            {post.readingTime}
          </span>
        </div>

        <h2>{post.title}</h2>
        <p className="blog-excerpt">{post.excerpt}</p>

        <span className="read">
          Read article
          <ArrowUpRight className="ico" />
        </span>
      </div>
    </Link>
  );
}
