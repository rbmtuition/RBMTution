import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Clock3,
  CreditCard,
  GraduationCap,
  Home,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { DirectoryHero } from "@/components/page/DirectoryHero";
import { FaqSection } from "@/components/ui/FaqSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/ui/SocialIcons";
import type { Faq } from "@/data/faqs";
import { siteConfig } from "@/data/site";
import {
  absoluteUrl,
  breadcrumbSchema,
  buildPageMetadata,
  faqSchema,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us — Home Tutors in Delhi NCR",
  description:
    "Call, WhatsApp or send an enquiry to RBM Tuition. Verified home and online tutors across Delhi, Noida, Greater Noida, Gurgaon, Ghaziabad and Faridabad.",
  path: "/contact",
  keywords: [
    "contact RBM Tuition",
    "home tutor enquiry Delhi NCR",
    "book home tutor Noida",
  ],
});

const faqs: Faq[] = [
  {
    question: "How quickly will I get a callback?",
    answer:
      "Our team is available 24 hours a day, 7 days a week. Most enquiries receive a callback within 30 minutes.",
  },
  {
    question: "Do I need to pay before the demo class?",
    answer:
      "No. The demo class is free and there is no obligation to continue. Fees are discussed only after you decide to start regular tuition.",
  },
  {
    question: "Can I request a female tutor?",
    answer:
      "Yes. Mention the preference in your enquiry and we will check availability in your locality before suggesting a tutor.",
  },
  {
    question: "I am a teacher. How do I join?",
    answer: `Apply through the tutor registration form on this website, or call the tutor line on ${siteConfig.tutorPhone} with your subjects, classes taught and preferred localities. Our team will explain the onboarding and demo process.`,
  },
];

const socialLinks = [
  {
    label: "Instagram",
    href: siteConfig.socials.instagram,
    Icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: siteConfig.socials.facebook,
    Icon: FacebookIcon,
  },
  {
    label: "YouTube",
    href: siteConfig.socials.youtube,
    Icon: YouTubeIcon,
  },
  {
    label: "LinkedIn",
    href: siteConfig.socials.linkedin,
    Icon: LinkedInIcon,
  },
];

const mapEmbedUrl =
  "https://www.google.com/maps?q=Urbtech%20Trade%20Center%2C%20Sector%20132%2C%20Noida%2C%20Uttar%20Pradesh%20201304&output=embed";

const directionsUrl =
  "https://www.google.com/maps/dir/?api=1&destination=Urbtech%20Trade%20Center%2C%20Sector%20132%2C%20Noida%2C%20Uttar%20Pradesh%20201304";

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact RBM Tuition",
    url: absoluteUrl("/contact"),
    description:
      "Contact details and enquiry form for home and online tuition across Delhi NCR.",
    about: { "@id": absoluteUrl("/#organization") },
    mainEntity: { "@id": absoluteUrl("/#organization") },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            contactSchema,
            faqSchema(faqs),
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ]),
          ]),
        }}
      />

      <DirectoryHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        chips={[
          { icon: Clock3, label: "Callback within 30 minutes" },
          { icon: BadgeCheck, label: "Free demo class" },
          { icon: Clock, label: "Open 24/7" },
          { icon: Home, label: "Home or online" },
        ]}
        title={
          <>
            Tell us what your child needs.{" "}
            <span className="text-gold-500">We&rsquo;ll take it from there.</span>
          </>
        }
        description="Share the class, subjects and locality. Our team will confirm tutor availability and arrange a free demo class — usually with a callback within 30 minutes."
        image={{
          src: "/photos/hero-home-tuition.avif",
          alt: "A tutor and parent discussing a study plan over a laptop at home",
        }}
        topTag={{ icon: MessageCircle, label: "Real people, not scripts" }}
        bottomTag={{ icon: Clock3, label: "30-min callback" }}
        primaryCta={{ href: "#contact-form", label: "Send an enquiry" }}
        stats={[
          {
            value: (
              <>
                <em>30</em> min
              </>
            ),
            label: "Typical callback time",
          },
          {
            value: (
              <>
                <em>24/7</em>
              </>
            ),
            label: "Phone, WhatsApp & email",
          },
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
                <em>₹0</em> demo
              </>
            ),
            label: "No obligation to continue",
          },
        ]}
      />

      <section className="section-pad tone-cream contact-main">
        <div className="container-site">
          <div className="contact-head" data-reveal>
            <p className="eyebrow">
              <MessageCircle className="ico" />
              Choose how we can help
            </p>
            <SectionHeading
              reveal={false}
              className="mt-0"
              title="One team, two phone lines, zero scripts"
              description="Whether you are a parent looking for a tutor or a teacher looking for assignments, start with the route that fits you."
            />
          </div>

          <div className="contact-layout">
            <aside
              className="contact-quick"
              aria-label="Quick contact options"
              data-reveal="left"
            >
              <article className="contact-card contact-card-parent">
                <div className="contact-card-top">
                  <span className="contact-card-ico" aria-hidden="true">
                    <Phone className="h-5 w-5" />
                  </span>
                  <p className="contact-card-kicker">Parents &amp; students</p>
                </div>
                <h3>Talk to us about a tutor</h3>
                <p className="contact-card-copy">
                  Call or WhatsApp to check availability in your locality. We
                  will arrange a free demo class with no obligation to continue.
                </p>
                <div className="contact-card-actions">
                  <a
                    href={siteConfig.phoneHref}
                    className="btn-gold contact-btn"
                  >
                    <Phone className="h-4 w-4" />
                    Call {siteConfig.phone}
                  </a>
                  <a
                    href={siteConfig.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline contact-btn"
                  >
                    <MessageCircle className="h-4 w-4" />
                    WhatsApp
                  </a>
                </div>
                <p className="contact-card-note">
                  <Clock3 className="ico" aria-hidden="true" />
                  {siteConfig.hours} · callbacks within 30 minutes
                </p>
              </article>

              <article className="contact-card contact-card-tutor">
                <div className="contact-card-top">
                  <span className="contact-card-ico" aria-hidden="true">
                    <GraduationCap className="h-5 w-5" />
                  </span>
                  <p className="contact-card-kicker">Teachers &amp; tutors</p>
                </div>
                <h3>Looking for tuition assignments?</h3>
                <p className="contact-card-copy">
                  Send your subjects, classes and preferred localities. We
                  handle the family conversations, matching and demo
                  coordination.
                </p>
                <div className="contact-card-actions">
                  <Link
                    href="/tutor-registration#tutor-application-form"
                    className="btn-gold contact-btn"
                  >
                    Apply as a tutor
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={siteConfig.tutorPhoneHref}
                    className="btn-ghost-light contact-btn"
                  >
                    <Phone className="h-4 w-4" />
                    Call {siteConfig.tutorPhone}
                  </a>
                </div>
                <p className="contact-card-note">
                  <BadgeCheck className="ico" aria-hidden="true" />
                  Applications reviewed within 24–48 hours
                </p>
              </article>
            </aside>

            <div
              id="contact-form"
              className="contact-form-col scroll-mt-24"
              data-reveal="fade"
            >
              <div className="contact-prep">
                <span className="contact-prep-label">Have this handy</span>
                <ul className="contact-prep-list">
                  <li>
                    <CheckCircle2 className="ico" aria-hidden="true" />
                    Class or exam
                  </li>
                  <li>
                    <CheckCircle2 className="ico" aria-hidden="true" />
                    Subject
                  </li>
                  <li>
                    <CheckCircle2 className="ico" aria-hidden="true" />
                    Locality
                  </li>
                  <li>
                    <CheckCircle2 className="ico" aria-hidden="true" />
                    Preferred time &amp; mode
                  </li>
                </ul>
              </div>
              <EnquiryForm
                variant="full"
                source="Contact page"
                eyebrow="Send an enquiry"
                title="Tell us what your child needs"
                description="Share a few details and our team will call you back — usually within 30 minutes — to confirm availability and arrange a free demo."
              />
            </div>
          </div>

          <div className="contact-strip" data-reveal="fade">
            <div className="contact-strip-grid">
              <a href={siteConfig.emailHref} className="contact-strip-item">
                <span className="contact-strip-ico" aria-hidden="true">
                  <Mail className="h-4 w-4" />
                </span>
                <span>
                  <small>Email</small>
                  <strong>{siteConfig.email}</strong>
                </span>
              </a>
              <Link href="/payment" className="contact-strip-item">
                <span className="contact-strip-ico" aria-hidden="true">
                  <CreditCard className="h-4 w-4" />
                </span>
                <span>
                  <small>Already a family?</small>
                  <strong>Pay fees</strong>
                </span>
              </Link>
              <div className="contact-strip-item contact-strip-static">
                <span className="contact-strip-ico" aria-hidden="true">
                  <Clock className="h-4 w-4" />
                </span>
                <span>
                  <small>Hours</small>
                  <strong>{siteConfig.hours}</strong>
                </span>
              </div>
            </div>
            <div className="contact-strip-social">
              <span className="contact-strip-small">Follow RBM Tuition</span>
              <div className="contact-social-links">
                {socialLinks.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`RBM Tuition on ${label}`}
                    className="contact-social-link"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad contact-visit">
        <div className="container-site">
          <div className="contact-visit-grid">
            <figure className="contact-visit-photo" data-reveal="fade">
              <Image
                src="/photos/office-centre.avif"
                alt="The RBM Tuition office desk and consultation space in Sector 132, Noida"
                fill
                quality={60}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover object-[center_60%]"
              />
              <figcaption className="contact-visit-badge">
                <MapPin className="ico" aria-hidden="true" />
                Urbtech Trade Center, Sector 132
              </figcaption>
            </figure>

            <div className="contact-visit-copy" data-reveal="right">
              <p className="eyebrow">
                <MapPin className="ico" />
                Visit our office
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="Prefer to meet in person?"
                description="Our Noida office is open for scheduled consultations. Call ahead so we can keep time aside for your child's class, subject and locality."
              />
              <dl className="contact-office-facts">
                <div>
                  <dt>
                    <MapPin className="ico" aria-hidden="true" />
                    Address
                  </dt>
                  <dd>{siteConfig.address.full}</dd>
                </div>
                <div>
                  <dt>
                    <Clock className="ico" aria-hidden="true" />
                    Hours
                  </dt>
                  <dd>{siteConfig.hours}</dd>
                </div>
                <div>
                  <dt>
                    <BadgeCheck className="ico" aria-hidden="true" />
                    Visits
                  </dt>
                  <dd>By appointment only</dd>
                </div>
              </dl>
              <div className="contact-visit-actions">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold"
                >
                  Get directions
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a href={siteConfig.phoneHref} className="btn-outline">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call before visiting
                </a>
              </div>
            </div>
          </div>

          <div className="contact-map-panel" data-reveal="fade">
            <iframe
              title="RBM Tuition office location in Sector 132, Noida"
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="contact-map-frame"
            />
          </div>
        </div>
      </section>

      <FaqSection
        items={faqs}
        id="contact-faqs"
        eyebrow="Contact FAQs"
        title="Questions before you call"
        description="Quick answers about callbacks, demo classes and tutor applications."
      />
    </>
  );
}
