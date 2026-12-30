import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpenCheck } from "lucide-react";
import { SubjectCard } from "@/components/cards/SubjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { subjects } from "@/data/subjects";

const homeSubjectSlugs = [
  "mathematics",
  "science",
  "english",
  "physics",
  "chemistry",
  "biology",
  "social-science",
  "accountancy",
];

const homeSubjects = homeSubjectSlugs.flatMap((slug) => {
  const subject = subjects.find((item) => item.slug === slug);
  return subject ? [subject] : [];
});

export function SubjectsSection() {
  return (
    <section id="subjects" className="section-lean tone-cream">
      <div className="container-site">
        <div className="sec-head" data-reveal>
          <div className="sec-head-copy">
            <p className="eyebrow">
              <BookOpenCheck className="ico" />
              Subjects
            </p>
            <SectionHeading
              reveal={false}
              className="mt-0"
              title="Subject specialists, not all-rounders"
              description="Every subject is taught by a tutor who has studied it deeply and knows the board's paper pattern."
            />
          </div>
          <Link href="/subjects" className="view-link">
            All {subjects.length} subjects
            <ArrowUpRight className="ico" />
          </Link>
        </div>

        <div className="subject-grid">
          {homeSubjects.map((subject, index) => (
            <div
              key={subject.slug}
              data-reveal="scale"
              style={
                {
                  "--reveal-delay": `${index * 40}ms`,
                } as CSSProperties
              }
              className="h-full"
            >
              <SubjectCard subject={subject} />
            </div>
          ))}
        </div>
        <p className="subjects-note" data-reveal="fade">
          Not sure which subjects need attention?{" "}
          <Link href="/#enquire">Ask for a free assessment with the demo class</Link>.
        </p>
      </div>
    </section>
  );
}
