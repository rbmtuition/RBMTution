import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  BookOpen,
  BookOpenCheck,
  GraduationCap,
  Phone,
  Sparkles,
  Target,
  Wallet,
} from "lucide-react";
import { CatalogHelp } from "@/components/page/CatalogHelp";
import { DirectoryHero } from "@/components/page/DirectoryHero";
import { ListingDemoForm } from "@/components/page/ListingDemoForm";
import { SubjectCatalog } from "@/components/subjects/SubjectCatalog";
import { FaqSection } from "@/components/ui/FaqSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq } from "@/data/faqs";
import { siteConfig } from "@/data/site";
import { subjects } from "@/data/subjects";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Home Tuition Subjects in Delhi NCR",
  description:
    "Subject home tuition in Delhi NCR for maths, applied maths, science, zoology, English, languages, commerce, humanities, civics, home science, computer science and AI. Classes 1-12.",
  path: "/subjects",
  keywords: [
    "maths home tutor Delhi NCR",
    "science tuition at home",
    "English home tuition",
    "subject wise tutor",
  ],
});

const examLinks = [
  { label: "JEE preparation", href: "/courses/jee" },
  { label: "NEET preparation", href: "/courses/neet" },
  { label: "CUET preparation", href: "/courses/cuet" },
];

const faqs: Faq[] = [
  {
    question: "Which subjects do you cover?",
    answer:
      "We arrange tutors for school subjects from EVS and languages to maths, science, commerce, humanities, computer science and AI. Share the class, board and subject so we can match a specialist.",
  },
  {
    question: "Can one tutor teach multiple subjects?",
    answer:
      "For primary and middle school, one tutor can usually cover all subjects. From Class 9 onwards, subject specialists are recommended for accuracy in each paper.",
  },
  {
    question: "Are subject tutors available online?",
    answer:
      "Yes. Every subject is available as live one-to-one online tuition with the same tutor screening and study planning used for home classes.",
  },
  {
    question: "Do you support CBSE, ICSE and IB?",
    answer:
      "Yes. Tell us the board and school when you enquire, and we will match a tutor familiar with that syllabus and marking pattern.",
  },
];

export default function SubjectsPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: subjects.map((subject, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: subject.name,
      url: absoluteUrl(`/subjects/${subject.slug}`),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />

      <DirectoryHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Subjects" }]}
        chips={[
          { icon: Sparkles, label: `${subjects.length} subjects` },
          { icon: GraduationCap, label: "Nursery to Class 12" },
          { icon: BookOpen, label: "CBSE, ICSE & IB" },
          { icon: BadgeCheck, label: "Free demo" },
        ]}
        title={
          <>
            Subject tutors who know the syllabus,{" "}
            <span className="text-gold-500">not just the textbook</span>
          </>
        }
        description="Choose a subject to see how tutors teach it, which classes are covered and how exam preparation is planned."
        image={{
          src: "/photos/exam-preparation-session.avif",
          alt: "A student revising from a textbook with notes and a calculator",
        }}
        topTag={{ icon: BookOpen, label: `${subjects.length} subjects` }}
        bottomTag={{ icon: Wallet, label: "₹0 demo class" }}
        primaryCta={{ href: "#subject-finder", label: "Find a subject" }}
        stats={[
          {
            value: (
              <>
                <em>{subjects.length}</em> subjects
              </>
            ),
            label: "School, boards & skills",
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
                <BookOpenCheck className="ico" />
                Subject-wise tuition
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="Find support for the paper that needs it"
                description="Subject specialists for senior classes, all-subject tutors for younger students."
              />
            </div>
            <a href={siteConfig.phoneHref} className="view-link">
              <Phone className="ico" />
              Talk to a counsellor
            </a>
          </div>

          <SubjectCatalog subjects={subjects} />

          <CatalogHelp
            icon={Target}
            title="Can't find your subject or board?"
            description="Tell us the subject, class and board you need. Subject tuition can also run alongside focused entrance preparation — explore our exam programmes:"
            prep={[
              "Subject",
              "Class",
              "Board",
              "Topics to focus on",
            ]}
          >
            <Link href="/contact#contact-form" className="btn-gold">
              Ask about a subject
              <ArrowRight className="h-4 w-4" />
            </Link>
            {examLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="btn-ghost-light"
              >
                {link.label}
                <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
          </CatalogHelp>
        </div>
      </section>

      <FaqSection
        items={faqs}
        eyebrow="Subject FAQs"
        title="Questions before choosing a subject"
        description="Quick answers on subject coverage, boards and online classes."
        helpTitle="Talk to a subject counsellor"
      />
      <ListingDemoForm
        source="Subjects listing"
        description="Tell us the subject, class and board. We'll match a tutor who knows the syllabus and arrange a free demo at home or online."
        prep={["Subject", "Class", "Board", "City & locality"]}
      />
    </>
  );
}
