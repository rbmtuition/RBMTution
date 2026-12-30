import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";
import { CourseCard } from "@/components/cards/CourseCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { courses } from "@/data/courses";

const homeCourseSlugs = [
  "class-9-10",
  "class-11-12-science",
  "jee",
  "neet",
];

const homeCourses = homeCourseSlugs.flatMap((slug) => {
  const course = courses.find((item) => item.slug === slug);
  return course ? [course] : [];
});

export function CoursesSection() {
  return (
    <section id="courses" className="section-lean tone-paper">
      <div className="container-site">
        <div className="sec-head" data-reveal>
          <div className="sec-head-copy">
            <p className="eyebrow">
              <BookOpen className="ico" />
              Courses
            </p>
            <SectionHeading
              reveal={false}
              className="mt-0"
              title="Tuition for every class and milestone"
              description="From primary school foundations to board exams and competitive entrances — choose a programme and we will match a tutor who teaches it well."
            />
          </div>
          <Link href="/courses" className="view-link">
            View all courses
            <ArrowUpRight className="ico" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeCourses.map((course, index) => (
            <div
              key={course.slug}
              data-reveal="scale"
              style={
                {
                  "--reveal-delay": `${index * 60}ms`,
                } as CSSProperties
              }
              className="h-full"
            >
              <CourseCard course={course} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
