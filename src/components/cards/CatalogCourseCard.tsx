import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { DataIcon } from "@/components/ui/DataIcon";
import { getCourseImage, type Course } from "@/data/courses";

export function CatalogCourseCard({ course }: { course: Course }) {
  const image = getCourseImage(course);

  return (
    <Link href={`/courses/${course.slug}`} className="cc-card group">
      <div className="cc-media">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          quality={55}
          sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw"
        />
        <span className="cc-tag">{course.label}</span>
      </div>
      <div className="cc-body">
        <span className="cc-ico">
          <DataIcon name={course.icon} className="ico" />
        </span>
        <h3>{course.shortName}</h3>
        <p>{course.blurb}</p>
        <div className="cc-foot">
          <span className="cc-cta">
            Explore course
            <ArrowRight className="ico" aria-hidden="true" />
          </span>
          <span className="cc-demo">
            <Sparkles className="ico" aria-hidden="true" />
            Free demo
          </span>
        </div>
      </div>
    </Link>
  );
}
