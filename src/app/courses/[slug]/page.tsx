import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  Home,
  Phone,
  Sparkles,
  Wallet,
} from "lucide-react";
import { CourseCard } from "@/components/cards/CourseCard";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FinalCta } from "@/components/home/FinalCta";
import { DetailShell } from "@/components/page/DetailShell";
/* import { QuickFactsCard } from "@/components/page/QuickFactsCard"; */
/* import { SidebarNavCard } from "@/components/page/SidebarNavCard"; */
import { StepsGrid } from "@/components/page/StepsGrid";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { FaqList } from "@/components/ui/FaqList";
import { courses, getCourse, getCourseImage } from "@/data/courses";
import { courseDetails } from "@/data/detailContent";
import { subjects } from "@/data/subjects";
import { siteConfig } from "@/data/site";
import { courseFaqs } from "@/lib/content";
import { tuitionSteps } from "@/lib/steps";
import {
  breadcrumbSchema,
  buildPageMetadata,
  courseSchema,
  faqSchema,
} from "@/lib/seo";
import { truncate } from "@/lib/utils";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourse(slug);
  if (!course) return { title: "Course not found" };

  const detail = courseDetails[course.slug];
  const description = truncate(
    detail?.intro ??
      `${course.name} at home or online across Delhi NCR. ${course.blurb}`,
  );

  return buildPageMetadata({
    title: `${course.name} in Delhi NCR`,
    description,
    path: `/courses/${course.slug}`,
    keywords: course.keywords,
  });
}

export default async function CoursePage({ params }: Props) {
  const { slug } = await params;
  const course = getCourse(slug);
  const detail = courseDetails[slug];

  if (!course || !detail) notFound();

  const path = `/courses/${course.slug}`;
  const photo = getCourseImage(course);
  const faqs = courseFaqs(course);
  const courseIndex = courses.findIndex((item) => item.slug === course.slug);
  const related = [1, 2, 3].map(
    (offset) => courses[(courseIndex + offset) % courses.length],
  );
  const subjectLinks = subjects.slice(0, 8);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            courseSchema({
              name: `${course.name} in Delhi NCR`,
              description: detail.intro,
              path,
            }),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Courses", path: "/courses" },
              { name: course.shortName, path },
            ]),
            faqSchema(faqs),
          ]),
        }}
      />

      <header className="hero-surface relative overflow-hidden text-white">
        <div className="container-site relative z-10 py-9 sm:py-12 lg:py-14">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Courses", href: "/courses" },
              { label: course.shortName },
            ]}
          />

          <div className="course-hero-grid">
            <div className="animate-fade-up">
              <div className="course-chips">
                <span>
                  <Sparkles className="ico" />
                  {course.label}
                </span>
                <span>
                  <Home className="ico" />
                  Home or online
                </span>
                <span>
                  <BookOpen className="ico" />
                  All major boards
                </span>
                <span>
                  <BadgeCheck className="ico" />
                  Free demo class
                </span>
              </div>

              <h1 className="mt-5 text-[2.35rem] leading-[1.03] font-extrabold tracking-[-0.045em] text-white sm:text-5xl xl:text-[3.55rem]">
                {course.name}{" "}
                <span className="text-gold-500">in Delhi NCR</span>
              </h1>

              <p className="mt-5 max-w-[560px] text-[16.5px] leading-[1.65] text-[#b8c1cf]">
                {detail.intro}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <EnquireLink href="#enquire" className="btn-gold">
                  Book a free demo
                  <ArrowRight className="h-4 w-4" />
                </EnquireLink>
                <a href={siteConfig.phoneHref} className="btn-ghost-light">
                  <Phone className="h-4 w-4" />
                  {siteConfig.phone}
                </a>
              </div>
            </div>

            <div className="course-visual animate-fade-up [animation-delay:120ms]">
              <span className="photo-tag tag-tl">
                <Wallet className="ico" />
                ₹0 demo class
              </span>
              <span className="photo-tag tag-br">
                <BadgeCheck className="ico" />
                1:1 subject tutor
              </span>
              <div className="course-photo">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  preload
                  loading="eager"
                  fetchPriority="high"
                  quality={60}
                  sizes="(min-width: 960px) 540px, 100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <div className="course-stats">
            <div className="course-stat">
              <b>{course.label}</b>
              <span>Classes covered</span>
            </div>
            <div className="course-stat">
              <b>
                <em>₹0</em> demo
              </b>
              <span>Free demo class</span>
            </div>
            <div className="course-stat">
              <b>1:1</b>
              <span>Personal attention</span>
            </div>
            <div className="course-stat">
              <b>
                24–48 <em>hrs</em>
              </b>
              <span>Tutor matching time</span>
            </div>
          </div>
        </div>
      </header>

      <DetailShell
        sidebar={
          <>
            {/* <SidebarNavCard
              title="Related courses"
              parent={{ label: "courses", href: "/courses" }}
              items={courses.map((item) => ({
                label: item.shortName,
                href: `/courses/${item.slug}`,
              }))}
              currentHref={path}
            />
            <QuickFactsCard
              items={[
                { label: "Classes", value: course.label },
                { label: "Boards", value: "CBSE · ICSE · IB" },
                { label: "Mode", value: "Home & online" },
                { label: "Demo class", value: "Free" },
                { label: "Coverage", value: "Delhi NCR" },
              ]}
            /> */}
            <EnquiryForm
              variant="compact"
              source={`Course — ${course.shortName}`}
            />
          </>
        }
      >
        <section className="outcomes-grid">
          <div>
            <p className="eyebrow">Inside the programme</p>
            <h2 className="mt-3 text-[2rem] leading-[1.06] font-extrabold tracking-[-0.04em] sm:text-[2.35rem]">
              What this programme covers
            </h2>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-muted">
              The syllabus is planned around your child&rsquo;s school, board
              and exam dates. Topics are revised in class, then practised with
              feedback.
            </p>
          </div>
          <ul className="outcomes-list">
            {detail.covers.map((item) => (
              <li key={item} className="outcome">
                <CheckCircle2 className="ico" />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section>
          <p className="eyebrow">The process</p>
          <h2 className="mt-3 text-[1.75rem] leading-tight font-extrabold tracking-[-0.035em] sm:text-[2rem]">
            How the tutoring works
          </h2>
          <div className="mt-6">
            <StepsGrid steps={tuitionSteps} />
          </div>
        </section>

        <section>
          <p className="eyebrow">Beyond the classroom</p>
          <h2 className="mt-3 text-[1.75rem] leading-tight font-extrabold tracking-[-0.035em] sm:text-[2rem]">
            Subjects and support
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-muted">
            {course.shortName} students can add subject-specific tutors or
            combine tuition with test series and doubt sessions. Popular subject
            pages:
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {subjectLinks.map((subject) => (
              <Link
                key={subject.slug}
                href={`/subjects/${subject.slug}`}
                className="chip inline-flex items-center"
              >
                {subject.name}
              </Link>
            ))}
          </div>
          <p className="mt-4 text-[15px] leading-[1.7] text-muted">
            Looking for a tutor in your locality? See{" "}
            <Link
              href="/locations"
              className="font-extrabold text-navy-900 underline decoration-gold-500 decoration-2 underline-offset-4 hover:text-gold-600"
            >
              all locations across Delhi NCR
            </Link>
            .
          </p>
        </section>

        <section>
          <p className="eyebrow">FAQs</p>
          <h2 className="mt-3 text-[1.75rem] leading-tight font-extrabold tracking-[-0.035em] sm:text-[2rem]">
            Frequently asked questions
          </h2>
          <div className="mt-5">
            <FaqList items={faqs} />
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Keep exploring</p>
              <h2 className="mt-3 text-[1.75rem] leading-tight font-extrabold tracking-[-0.035em] sm:text-[2rem]">
                Other courses
              </h2>
            </div>
            <Link
              href="/courses"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-navy-900 hover:text-gold-600"
            >
              All courses
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="related-grid mt-5">
            {related.map((item) => (
              <CourseCard key={item.slug} course={item} />
            ))}
          </div>
        </section>
      </DetailShell>

      <FinalCta />
    </>
  );
}
