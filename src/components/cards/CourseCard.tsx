import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getCourseImage, type Course } from "@/data/courses";
import { DataIcon } from "@/components/ui/DataIcon";

export function CourseCard({ course }: { course: Course }) {
  const image = getCourseImage(course);

  return (
    <Link href={`/courses/${course.slug}`} className="course-card group">
      <div className="course-thumb">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          quality={55}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <div className="course-body">
        <div className="flex items-start justify-between gap-3">
          <span className="course-ico">
            <DataIcon name={course.icon} className="ico" />
          </span>
          <span className="course-tag">{course.label}</span>
        </div>
        <h3 className="mt-5 text-[1.3rem] leading-snug font-extrabold tracking-[-0.03em]">
          {course.shortName}
        </h3>
        <p className="mt-2 flex-1 text-[14.5px] leading-[1.6] text-muted">
          {course.blurb}
        </p>
        <span className="course-link mt-5">
          Explore course
          <ArrowRight className="ico" />
        </span>
      </div>
    </Link>
  );
}
