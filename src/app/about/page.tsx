import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  ClipboardCheck,
  Clock3,
  GraduationCap,
  HeartHandshake,
  MapPin,
  MessageSquareQuote,
  Phone,
  ShieldCheck,
  Star,
  Users,
  Wallet,
} from "lucide-react";
import { DigitalSolutionsBanner } from "@/components/home/DigitalSolutionsCta";
import { FinalCta } from "@/components/home/FinalCta";
import { DirectoryHero } from "@/components/page/DirectoryHero";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cities, totalAreas } from "@/data/locations";
import { siteConfig } from "@/data/site";
import { googleReviewsSummary, testimonials } from "@/data/testimonials";
import { absoluteUrl, breadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Verified Home Tutors in Delhi NCR",
  description:
    "RBM Tuition connects families across Delhi NCR with verified home and online tutors. Learn how we screen, match and support tutors for Nursery to Class 12.",
  path: "/about",
  keywords: [
    "about RBM Tuition",
    "verified home tutors Delhi NCR",
    "home tuition agency Noida",
  ],
});

const vetting = [
  {
    icon: ClipboardCheck,
    title: "Application and subject review",
    description:
      "We look at the subjects a tutor can actually teach, their class-level comfort and their track record before anything else.",
  },
  {
    icon: BadgeCheck,
    title: "Qualification and ID checks",
    description:
      "Educational documents and identity are verified before a tutor is offered to a family.",
  },
  {
    icon: GraduationCap,
    title: "Demo lesson",
    description:
      "A tutor's explanation has to land with a real student. The demo is where teaching quality gets tested, not just described.",
  },
  {
    icon: HeartHandshake,
    title: "Feedback after starting",
    description:
      "We ask how the first weeks went. If the fit is wrong, we arrange a replacement instead of pushing through.",
  },
];

const promises = [
  {
    icon: BadgeCheck,
    title: "The demo is always free",
    description:
      "No payment is needed to meet a tutor. Families should choose with evidence, not a sales call.",
  },
  {
    icon: Wallet,
    title: "Fees are agreed upfront",
    description:
      "The monthly quote depends on class, subjects, sessions and experience. There are no surprise add-ons later.",
  },
  {
    icon: Users,
    title: "One student at a time",
    description:
      "Home and online tuition are one-to-one by default, so lessons can slow down or speed up with the student.",
  },
  {
    icon: MessageSquareQuote,
    title: "Parents stay informed",
    description:
      "Tests and progress updates tell you what improved and what still needs work, in plain language.",
  },
];

const galleryShots = [
  {
    src: "/photos/gallery-doubt-solving.avif",
    alt: "A tutor pointing at a student's workbook during a home lesson",
    label: "Doubt clearing",
    caption: "Questions are answered at the point they come up.",
  },
  {
    src: "/photos/exam-preparation-session.avif",
    alt: "Open textbooks, notes and a calculator laid out for revision",
    label: "Structured revision",
    caption: "A plan tied to the syllabus and the next test.",
  },
  {
    src: "/photos/gallery-test-correction.avif",
    alt: "A teacher marking a test paper with a red pen",
    label: "Marked work",
    caption: "Every paper comes back with corrections and next steps.",
  },
  {
    src: "/photos/online-tuition-session.avif",
    alt: "A student attending a one-to-one online tuition session on a laptop",
    label: "Live online",
    caption: "The same one-to-one support when home is not possible.",
  },
];

const featuredReview = testimonials[0];
const shortReview = testimonials[1];

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About RBM Tuition",
    url: absoluteUrl("/about"),
    description:
      "How RBM Tuition screens, matches and supports home and online tutors across Delhi NCR.",
    about: { "@id": absoluteUrl("/#organization") },
    mainEntity: { "@id": absoluteUrl("/#organization") },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            aboutSchema,
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ]),
          ]),
        }}
      />

      <DirectoryHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
        chips={[
          { icon: BadgeCheck, label: "23,000+ tutors" },
          { icon: ShieldCheck, label: "ISO 9001:2015 certified" },
          { icon: MapPin, label: "6 cities" },
          { icon: Clock3, label: "10+ years" },
        ]}
        title={
          <>
            Right teacher. <span className="text-gold-500">Bright future.</span>{" "}
            That is the whole idea.
          </>
        }
        description="RBM Tuition exists to make one decision less stressful for parents: finding a tutor who fits the student, not just the vacancy."
        image={{
          src: "/photos/about-team.avif",
          alt: "The RBM Tuition team talking together at the office",
        }}
        topTag={{ icon: BadgeCheck, label: "Verified tutors" }}
        bottomTag={{ icon: HeartHandshake, label: "Parent-first matching" }}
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
                <em>10+</em>
              </>
            ),
            label: "Years of tutoring",
          },
          {
            value: (
              <>
                <em>6</em>
              </>
            ),
            label: "Cities covered",
          },
          {
            value: (
              <>
                <em>{totalAreas}+</em>
              </>
            ),
            label: "Localities served",
          },
        ]}
      />

      <section className="section-pad">
        <div className="container-site about-story-grid">
          <div className="about-story-media" data-reveal="fade">
            <div className="about-story-photo">
              <Image
                src="/photos/hero-home-tuition.avif"
                alt="A tutor and a school student working through a lesson together at home"
                fill
                quality={60}
                sizes="(min-width: 980px) 500px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="about-story-badge">
              <span className="about-story-badge-num">1:1</span>
              <span className="about-story-badge-copy">
                <strong>One student at a time</strong>
                <small>Home and live online tuition</small>
              </span>
            </div>
          </div>

          <div className="about-story-copy">
            <div data-reveal>
              <p className="eyebrow">
                <HeartHandshake className="ico" />
                Why we exist
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="A matching problem, not a tuition problem"
              />
            </div>

            <div
              className="about-story-body"
              data-reveal
              style={{ "--reveal-delay": "80ms" } as CSSProperties}
            >
              <p>
                Most families do not struggle to find a tutor. They struggle to
                find the right one. A teacher who is excellent for a Class 12
                physics student may be the wrong fit for a Class 4 child who
                needs patience and routine. A tutor who lives ten minutes away
                may still not understand the school&rsquo;s internal assessment
                pattern.
              </p>
              <p>
                RBM Tuition was built around that gap. We start with the
                student&rsquo;s class, board, subject and locality. Then we look
                for a tutor whose teaching style and syllabus experience match
                the requirement. The free demo is the final check, and the
                family makes the decision.
              </p>
              <p>
                Over the years, that approach has grown into a network of more
                than 23,000 registered tutors across Delhi, Noida, Greater Noida,
                Gurgaon, Ghaziabad and Faridabad, plus live online tuition for
                families outside NCR.
              </p>
            </div>

            <blockquote
              className="about-mission"
              data-reveal
              style={{ "--reveal-delay": "140ms" } as CSSProperties}
            >
              <span className="about-mission-mark" aria-hidden="true">
                <MessageSquareQuote className="ico" />
              </span>
              <p>
                The free demo is the final check, and the family makes the
                decision.
              </p>
            </blockquote>

            <div
              className="about-story-links"
              data-reveal="fade"
              style={{ "--reveal-delay": "200ms" } as CSSProperties}
            >
              <Link href="/services" className="view-link">
                Explore services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/subjects" className="view-link">
                Browse subjects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad tone-ink about-promise">
        <div className="container-site">
          <div className="sec-head" data-reveal>
            <div className="sec-head-copy">
              <p className="eyebrow">
                <ShieldCheck className="ico" />
                Our promise
              </p>
              <SectionHeading
                reveal={false}
                tone="dark"
                className="mt-0"
                title="What every family should expect"
                description="These are not extras. They are the baseline we hold ourselves to, whether the class happens at home or online."
              />
            </div>
            <EnquireLink href="/#enquire" className="view-link">
              Book a free demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </EnquireLink>
          </div>

          <div className="promise-grid">
            {promises.map(({ icon: Icon, title, description }, index) => (
              <div
                key={title}
                className="promise-item"
                data-reveal="scale"
                style={
                  { "--reveal-delay": `${index * 70}ms` } as CSSProperties
                }
              >
                <div className="promise-item-top">
                  <span className="promise-ico" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="promise-num" aria-hidden="true">
                    0{index + 1}
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>

          <div className="about-seals" data-reveal="fade">
            <p className="about-seals-label">
              <ShieldCheck className="ico" aria-hidden="true" />
              Our quality commitments
            </p>
            <ul className="about-seal-list">
              {siteConfig.certifications.map((cert) => (
                <li key={cert.label} className="about-seal">
                  <BadgeCheck className="ico" aria-hidden="true" />
                  <span>
                    <strong>{cert.label}</strong>
                    <small>{cert.detail}</small>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="about-seals-note">
            Certification and registration details are published as listed on
            our official records. You can ask for documentation during
            onboarding.
          </p>
        </div>
      </section>

      <section className="section-pad tone-cream">
        <div className="container-site">
          <div className="sec-head" data-reveal>
            <div className="sec-head-copy">
              <p className="eyebrow">
                <ClipboardCheck className="ico" />
                Our process
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="How we vet and match tutors"
                description="A shortlist is not a match. Every tutor goes through these checks before a family sees the recommendation."
              />
            </div>
          </div>

          <ol className="about-process">
            {vetting.map(({ icon: Icon, title, description }, index) => (
              <li
                key={title}
                className="about-step"
                data-reveal="scale"
                style={
                  { "--reveal-delay": `${index * 70}ms` } as CSSProperties
                }
              >
                <div className="about-step-top">
                  <span className="about-step-num" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="about-step-ico" aria-hidden="true">
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <div className="sec-head" data-reveal>
            <div className="sec-head-copy">
              <p className="eyebrow">
                <MessageSquareQuote className="ico" />
                Parent voices
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="What families tell us"
                description="Real Google reviews from parents, students and tutors who have worked with RBM."
              />
            </div>
          </div>

          <div className="about-proof-panel" data-reveal="fade">
            <figure className="about-proof-quote">
              <div
                className="about-stars"
                role="img"
                aria-label={`${featuredReview.rating} out of 5 stars`}
              >
                {Array.from({ length: featuredReview.rating }).map((_, i) => (
                  <Star key={i} aria-hidden="true" />
                ))}
              </div>
              <blockquote>&ldquo;{featuredReview.quote}&rdquo;</blockquote>
              <figcaption className="about-proof-person">
                <span className="about-proof-avatar">
                  <Image
                    src={featuredReview.avatar}
                    alt={`${featuredReview.name} profile photo`}
                    width={46}
                    height={46}
                    sizes="46px"
                    unoptimized
                  />
                </span>
                <span>
                  <strong>{featuredReview.name}</strong>
                  <small>{featuredReview.detail}</small>
                </span>
              </figcaption>
            </figure>

            <div className="about-proof-aside">
              <div className="about-proof-rating">
                <span className="about-proof-kicker">Google rating</span>
                <div className="about-proof-score">
                  <strong>{googleReviewsSummary.rating.toFixed(1)}</strong>
                  <div>
                    <span className="about-proof-score-line">
                      <Star aria-hidden="true" />
                      Out of 5
                    </span>
                    <span>{googleReviewsSummary.countLabel} Google reviews</span>
                  </div>
                </div>
              </div>

              <figure className="about-proof-mini">
                <blockquote>&ldquo;{shortReview.quote}&rdquo;</blockquote>
                <figcaption className="about-proof-person">
                  <span className="about-proof-avatar">
                    <Image
                      src={shortReview.avatar}
                      alt={`${shortReview.name} profile photo`}
                      width={38}
                      height={38}
                      sizes="38px"
                      unoptimized
                    />
                  </span>
                  <span>
                    <strong>{shortReview.name}</strong>
                    <small>{shortReview.detail}</small>
                  </span>
                </figcaption>
              </figure>

              <a
                href={googleReviewsSummary.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light about-proof-link"
                aria-label="Read all RBM Tuition Google reviews (opens in new tab)"
              >
                Read all Google reviews
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad tone-cream">
        <div className="container-site">
          <div className="sec-head" data-reveal>
            <div className="sec-head-copy">
              <p className="eyebrow">
                <BookOpen className="ico" />
                In the classroom
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="What lessons actually look like"
                description="Close-ups from home and online sessions: guided practice, doubt clearing, structured revision and feedback on every test."
              />
            </div>
            <EnquireLink href="/#enquire" className="view-link">
              See a free demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </EnquireLink>
          </div>

          <div className="about-gallery">
            {galleryShots.map((shot, index) => (
              <figure
                key={shot.src}
                className="about-gallery-item"
                data-reveal="scale"
                style={
                  { "--reveal-delay": `${index * 70}ms` } as CSSProperties
                }
              >
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  quality={55}
                  sizes="(min-width: 1024px) 680px, (min-width: 621px) 50vw, 100vw"
                  className="object-cover"
                />
                <figcaption>
                  <span>{shot.label}</span>
                  <p>{shot.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-site">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-16">
            <div>
              <p className="eyebrow">
                <MapPin className="ico" />
                Where we work
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="Local in Delhi NCR, available online across India"
                description={`Home tutors are available across ${totalAreas}+ localities in six cities. If a home tutor is not available at your preferred time, or your family travels often, the same tutor-matching process is available online.`}
              />
              <div className="mt-6 flex flex-wrap gap-2">
                {cities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/locations/${city.slug}`}
                    className="rounded-full border border-navy-100 bg-white px-4 py-1.5 text-xs font-bold text-navy-800 transition hover:border-gold-300 hover:bg-gold-50"
                  >
                    {city.name}
                  </Link>
                ))}
              </div>
              <Link href="/locations" className="view-link mt-6">
                Browse all locations
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <aside className="about-tutor-band" data-reveal="fade">
              <span className="about-tutor-ico" aria-hidden="true">
                <Users className="h-5 w-5" />
              </span>
              <p className="about-tutor-kicker">For teachers &amp; tutors</p>
              <h2>Are you a teacher?</h2>
              <p className="about-tutor-copy">
                We are always looking for subject specialists who can explain
                clearly and work patiently with school students. Tell us your
                subjects, classes and preferred localities.
              </p>
              <div className="about-tutor-actions">
                <a
                  href={siteConfig.tutorPhoneHref}
                  className="btn-gold px-5 py-2.5 text-[13px]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {siteConfig.tutorPhone}
                </a>
                <Link
                  href="/contact"
                  className="btn-outline px-5 py-2.5 text-[13px]"
                >
                  Contact the tutor team
                </Link>
              </div>
              <p className="about-tutor-hours">
                Tutor line hours: {siteConfig.hours}.
              </p>
            </aside>
          </div>

          <DigitalSolutionsBanner />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
