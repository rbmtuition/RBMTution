import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Home,
  MapPin,
  Phone,
  ShieldCheck,
  Users,
} from "lucide-react";
import { TutorRegistrationForm } from "@/components/forms/TutorRegistrationForm";
import { DirectoryHero } from "@/components/page/DirectoryHero";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { FaqSection } from "@/components/ui/FaqSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq } from "@/data/faqs";
import { siteConfig } from "@/data/site";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildPageMetadata,
  faqSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Tutor Registration — Home & Online Tuition Jobs",
  description:
    "Apply to teach with RBM Tuition. Share your qualifications, subjects, classes and availability for home and online tuition assignments across Delhi NCR.",
  path: "/tutor-registration",
  keywords: [
    "tuition jobs Delhi NCR",
    "home tutor jobs Noida",
    "online tuition jobs India",
    "apply as a tutor RBM Tuition",
  ],
});

const reasons: {
  title: string;
  description: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Verified families",
    description:
      "We confirm the class, subjects and locality before sharing any assignment.",
    icon: ShieldCheck,
  },
  {
    title: "Home and online work",
    description:
      "Take assignments in the mode that fits your schedule and travel range.",
    icon: Home,
  },
  {
    title: "Flexible timings",
    description:
      "Teach on weekday mornings, evenings or weekends based on your availability.",
    icon: Clock3,
  },
  {
    title: "One point of contact",
    description:
      "Our tutor team coordinates demo classes, fee discussions and feedback.",
    icon: Users,
  },
];

const nextSteps = [
  {
    title: "Apply online",
    description:
      "Share your qualifications, subjects, classes and availability.",
  },
  {
    title: "Screening call",
    description:
      "We verify your details and understand your teaching strengths.",
  },
  {
    title: "Demo and onboarding",
    description:
      "Meet the family for a demo class and start once both sides agree.",
  },
];

const applicationChecklist = [
  "Qualification and teaching experience",
  "Classes, subjects and boards you teach",
  "Languages you are comfortable teaching in",
  "City, area and preferred teaching mode",
  "Expected fee range and weekly availability",
];

const faqs: Faq[] = [
  {
    question: "How soon will I hear back after applying?",
    answer:
      "Our team reviews applications within 24–48 hours. If your subjects, classes and locality match a current requirement, we will call you for a short screening conversation.",
  },
  {
    question: "What happens in the demo class?",
    answer:
      "You meet the family at the agreed time and take a short demo lesson. If both sides are happy, the tuition starts and our tutor team coordinates the feedback and fee discussion.",
  },
  {
    question: "Can I choose only home or only online assignments?",
    answer:
      "Yes. Select your preferred teaching mode in the application. We match you with home assignments in your travel area or live online assignments based on your preference and availability.",
  },
  {
    question: "Which classes and boards can I teach?",
    answer:
      "The form lets you pick the classes, subjects and boards you are comfortable with, from Nursery to Class XII. Select only what you can teach confidently.",
  },
  {
    question: "How are assignments shared with tutors?",
    answer:
      "We match your profile to family requirements by class, subject, board, locality and availability. When there is a fit, our team contacts you to confirm the details before arranging a demo.",
  },
  {
    question: "Can I teach in more than one locality?",
    answer:
      "Yes. Add the city and area you are willing to travel to, along with your weekly availability and expected fee range, when you apply.",
  },
];

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Tutor Registration",
  url: absoluteUrl("/tutor-registration"),
  description:
    "Apply to teach with RBM Tuition for home and online tuition assignments across Delhi NCR.",
  isPartOf: { "@id": absoluteUrl("/#website") },
  about: { "@id": absoluteUrl("/#organization") },
};

export default function TutorRegistrationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            webPageSchema,
            faqSchema(faqs),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Tutor registration", path: "/tutor-registration" },
            ]),
          ]),
        }}
      />

      <DirectoryHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Tutor registration" },
        ]}
        chips={[
          { icon: Clock3, label: "Review in 24–48 hours" },
          { icon: Home, label: "Home & online assignments" },
          { icon: GraduationCap, label: "Nursery–XII classes" },
          { icon: MapPin, label: "Delhi NCR localities" },
        ]}
        title={
          <>
            Teach with <span className="text-gold-500">RBM Tuition</span>
          </>
        }
        description="Join a network of 23,000+ tutors and take up home or online tuition assignments across Delhi NCR. Tell us what you teach and where you can travel — we handle the family conversations, matching and coordination."
        image={{
          src: "/photos/tutor-portrait.avif",
          alt: "A friendly tutor standing in front of a classroom chalkboard",
        }}
        topTag={{ icon: BadgeCheck, label: "23,000+ tutors" }}
        bottomTag={{ icon: Clock3, label: "Reviewed in 24–48 hrs" }}
        primaryCta={{
          href: "#tutor-application-form",
          label: "Start application",
        }}
        secondaryCta={{
          href: siteConfig.tutorPhoneHref,
          label: siteConfig.tutorPhone,
          icon: Phone,
        }}
        stats={[
          {
            value: (
              <>
                <em>23,000+</em>
              </>
            ),
            label: "Registered tutors",
          },
          {
            value: (
              <>
                <em>24–48</em> hrs
              </>
            ),
            label: "Typical application review",
          },
          {
            value: (
              <>
                <em>2</em> modes
              </>
            ),
            label: "Home and live online",
          },
          {
            value: (
              <>
                <em>6</em> cities
              </>
            ),
            label: "Delhi NCR coverage",
          },
        ]}
      />

      <section className="section-pad tone-cream tutor-page-apply">
        <div className="container-site">
          <div className="tutor-page-layout">
            <div
              id="tutor-application-form"
              className="scroll-mt-24 tutor-page-form"
              data-reveal="fade"
            >
              <p className="tutor-page-form-note">
                <Clock3 className="ico" aria-hidden="true" />
                About 3 minutes. Keep your qualification, subjects and
                availability handy.
              </p>
              <TutorRegistrationForm />
            </div>

            <aside
              className="tutor-page-aside"
              aria-label="Tutor application help"
            >
              <div className="tutor-page-proof" data-reveal="left">
                <div className="tutor-page-proof-media">
                  <Image
                    src="/photos/group-classes-session.avif"
                    alt="A tutor guiding a small group of students through a lesson"
                    fill
                    quality={60}
                    sizes="(min-width: 1024px) 380px, 100vw"
                    className="object-cover"
                  />
                  <span className="tutor-page-proof-badge">
                    <strong>23,000+</strong>
                    <small>registered tutors</small>
                  </span>
                </div>
                <div className="tutor-page-proof-copy">
                  <p className="eyebrow">
                    <GraduationCap className="ico" />
                    Tutor network
                  </p>
                  <p>
                    Verified teachers taking home and online assignments across
                    Delhi NCR.
                  </p>
                </div>
              </div>

              <div
                className="tutor-page-checklist"
                data-reveal="left"
                style={{ "--reveal-delay": "80ms" } as CSSProperties}
              >
                <p className="tutor-page-aside-kicker">What you&rsquo;ll need</p>
                <h2 className="tutor-page-aside-title">Keep these ready</h2>
                <ul>
                  {applicationChecklist.map((item) => (
                    <li key={item}>
                      <CheckCircle2 className="ico" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="tutor-page-checklist-note">
                  Resume link is optional — a Google Drive, LinkedIn or
                  portfolio URL works.
                </p>
              </div>

              <div
                className="tutor-page-help"
                data-reveal="left"
                style={{ "--reveal-delay": "140ms" } as CSSProperties}
              >
                <p className="tutor-page-help-kicker">Tutor helpline</p>
                <h2>Talk to the tutor team</h2>
                <p>
                  Questions about assignments, timings or onboarding? Call
                  before you apply.
                </p>
                <a
                  href={siteConfig.tutorPhoneHref}
                  className="tutor-page-help-phone"
                >
                  <Phone className="ico" aria-hidden="true" />
                  {siteConfig.tutorPhone}
                </a>
                <span className="tutor-page-help-hours">
                  {siteConfig.hours}
                </span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-pad tutor-page-info">
        <div className="container-site">
          <div className="sec-head" data-reveal>
            <div className="sec-head-copy">
              <p className="eyebrow">
                <BadgeCheck className="ico" />
                Why teach with us
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="The admin is handled. You focus on teaching."
                description="From confirming the family to coordinating the demo, our team stays involved so every assignment is clear before you start."
              />
            </div>
            <EnquireLink href="#tutor-application-form" className="view-link">
              Start application
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </EnquireLink>
          </div>

          <div className="tutor-page-info-grid">
            <div className="tutor-page-reasons" data-reveal="fade">
              {reasons.map(({ title, description, icon: Icon }) => (
                <article className="tutor-page-reason" key={title}>
                  <span className="tutor-page-reason-ico" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="tutor-page-steps-panel" data-reveal="right">
              <p className="tutor-page-steps-kicker">What happens next</p>
              <h3>From application to first class</h3>
              <ol className="tutor-page-steps">
                {nextSteps.map((item, index) => (
                  <li key={item.title}>
                    <span className="tutor-page-step-num" aria-hidden="true">
                      0{index + 1}
                    </span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="tutor-page-steps-note">
                <Clock3 className="ico" aria-hidden="true" />
                Applications are usually reviewed within 24–48 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        items={faqs}
        id="tutor-faqs"
        eyebrow="Tutor FAQs"
        title="Questions teachers ask before applying"
        description="Still unsure? Call the tutor helpline and speak to the team that handles tutor applications and assignments."
        helpTitle="Tutor helpline"
        helpPhone={siteConfig.tutorPhone}
        helpPhoneHref={siteConfig.tutorPhoneHref}
        className="section-pad tone-cream tutor-page-faq"
      />

      <section className="tutor-page-closing-section">
        <div className="container-site">
          <div
            className="catalog-help tutor-page-closing"
            data-reveal="fade"
          >
            <div className="catalog-help-copy">
              <span className="catalog-help-ico" aria-hidden="true">
                <GraduationCap className="h-5 w-5" />
              </span>
              <div>
                <h3>Ready to send your application?</h3>
                <p>
                  It takes about 3 minutes. If you would rather talk first, call
                  the tutor helpline on {siteConfig.tutorPhone}.
                </p>
              </div>
            </div>
            <div className="catalog-help-actions">
              <EnquireLink
                href="#tutor-application-form"
                className="btn-gold"
              >
                Apply as a tutor
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </EnquireLink>
              <a
                href={siteConfig.tutorPhoneHref}
                className="btn-ghost-light"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call tutor line
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
