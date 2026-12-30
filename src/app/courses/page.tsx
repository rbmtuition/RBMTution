import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  ClipboardList,
  GraduationCap,
  Home,
  MessagesSquare,
  Phone,
  Sparkles,
  Wallet,
} from "lucide-react";
import { CourseCatalog } from "@/components/courses/CourseCatalog";
import { CatalogHelp } from "@/components/page/CatalogHelp";
import { DirectoryHero } from "@/components/page/DirectoryHero";
import { ListingDemoForm } from "@/components/page/ListingDemoForm";
import { StepsGrid } from "@/components/page/StepsGrid";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { FaqSection } from "@/components/ui/FaqSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { courses } from "@/data/courses";
import type { Faq } from "@/data/faqs";
import { siteConfig } from "@/data/site";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { tuitionSteps } from "@/lib/steps";

const description =
  "Explore home tuition courses in Delhi NCR for Nursery to Class 12 — CBSE, ICSE, IB, JEE, NEET, CUET, board exams and crash courses. Book a free demo.";

export const metadata: Metadata = buildPageMetadata({
  title: "Home Tuition Courses in Delhi NCR",
  description,
  path: "/courses",
  keywords: [
    "home tuition courses Delhi NCR",
    "class 10 home tuition",
    "JEE home tuition",
    "NEET home tuition",
    "CBSE home tutor",
  ],
});

const faqs: Faq[] = [
  {
    question: "Which courses do you offer?",
    answer:
      "We cover primary (Class 1–5), middle school (Class 6–8), Class 9–10 board preparation, Class 11–12 science, commerce and humanities, plus JEE, NEET, CUET, foundation, board exam and crash courses.",
  },
  {
    question: "Can we combine home and online classes?",
    answer:
      "Yes. Many families use home tuition during the week and online classes when travelling. The same tutor and study plan can continue across both modes.",
  },
  {
    question: "How are tutors matched to a course?",
    answer:
      "We match by class, subject, board and locality, then confirm the tutor's subject knowledge with a demo. You meet the tutor in a free demo class before committing.",
  },
  {
    question: "What does the free demo include?",
    answer:
      "The demo includes a short level assessment, an explanation of the study plan and a sample lesson. There is no payment or obligation to continue.",
  },
];

export default function CoursesPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: courses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: course.name,
      url: absoluteUrl(`/courses/${course.slug}`),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />

      <DirectoryHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Courses" }]}
        chips={[
          { icon: Sparkles, label: `${courses.length} programmes` },
          { icon: GraduationCap, label: "Nursery to Class 12" },
          { icon: Home, label: "Home or online" },
          { icon: BadgeCheck, label: "Free demo" },
        ]}
        title={
          <>
            Home tuition courses for{" "}
            <span className="text-gold-500">every class and exam</span>
          </>
        }
        description="Structured programmes for Nursery to Class 12, all major boards, and competitive exams — taught at home or online by verified tutors."
        image={{
          src: "/photos/exam-preparation-session.avif",
          alt: "A revision desk with textbooks, notes and a calculator beside a handwritten answer sheet",
        }}
        topTag={{ icon: Sparkles, label: `${courses.length} programmes` }}
        bottomTag={{ icon: Wallet, label: "₹0 demo class" }}
        primaryCta={{ href: "#course-finder", label: "Browse programmes" }}
        stats={[
          {
            value: (
              <>
                <em>{courses.length}</em> programmes
              </>
            ),
            label: "School, boards & entrances",
          },
          {
            value: (
              <>
                Nursery–<em>12</em>
              </>
            ),
            label: "Classes covered",
          },
          {
            value: (
              <>
                <em>4</em> boards
              </>
            ),
            label: "CBSE · ICSE · IB · NIOS",
          },
          {
            value: (
              <>
                <em>₹0</em> demo
              </>
            ),
            label: "Home or online",
          },
        ]}
      />

      <section className="section-pad">
        <div className="container-site">
          <div className="sec-head" data-reveal>
            <div className="sec-head-copy">
              <p className="eyebrow">
                <BookOpen className="ico" />
                Explore programmes
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="Pick the right starting point"
                description="Every programme includes a free demo, a personalised study plan and regular progress feedback."
              />
            </div>
            <a href={siteConfig.phoneHref} className="view-link">
              <Phone className="ico" />
              Talk to a counsellor
            </a>
          </div>

          <CourseCatalog courses={courses} />

          <CatalogHelp
            icon={MessagesSquare}
            title="Not sure which programme fits?"
            description="Share the class, board and exam goal. We'll recommend a starting point and arrange a free demo with a matched tutor."
            prep={["Class or exam", "Board", "Subjects", "Target exam or term"]}
          >
            <EnquireLink href="/#enquire" className="btn-gold">
              Get a programme recommendation
              <ArrowRight className="h-4 w-4" />
            </EnquireLink>
            <a href={siteConfig.phoneHref} className="btn-ghost-light">
              <Phone className="h-4 w-4" />
              {siteConfig.phone}
            </a>
          </CatalogHelp>

          <div className="listing-block">
            <div className="sec-head" data-reveal>
              <div className="sec-head-copy">
                <p className="eyebrow">
                  <ClipboardList className="ico" />
                  How it works
                </p>
                <SectionHeading
                  reveal={false}
                  className="mt-0"
                  title="How a course plan is built"
                  description="Every programme starts with the student's current level, school syllabus and exam timeline — then the plan follows."
                />
              </div>
            </div>
            <StepsGrid steps={tuitionSteps} />
          </div>
        </div>
      </section>

      <FaqSection
        items={faqs}
        eyebrow="Course FAQs"
        title="Questions before choosing a programme"
        description="Quick answers on programmes, class groups and the free demo."
        helpTitle="Talk to a course counsellor"
      />
      <ListingDemoForm
        source="Courses listing"
        description="Share the class, board and subjects. We'll match a verified tutor, run a short level check and arrange a free demo at home or online."
        prep={["Class or exam", "Board", "Subjects", "City & locality"]}
      />
    </>
  );
}
