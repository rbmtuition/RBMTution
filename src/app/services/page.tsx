import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  ClipboardList,
  Home,
  Layers,
  MessagesSquare,
  Phone,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";
import { DigitalSolutionsBanner } from "@/components/home/DigitalSolutionsCta";
import { CatalogHelp } from "@/components/page/CatalogHelp";
import { DirectoryHero } from "@/components/page/DirectoryHero";
import { ListingDemoForm } from "@/components/page/ListingDemoForm";
import { StepsGrid } from "@/components/page/StepsGrid";
import { FormatComparison } from "@/components/services/FormatComparison";
import { ServiceCatalog } from "@/components/services/ServiceCatalog";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { FaqSection } from "@/components/ui/FaqSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq } from "@/data/faqs";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";
import { tuitionSteps } from "@/lib/steps";

export const metadata: Metadata = buildPageMetadata({
  title: "Home Tuition Services in Delhi NCR",
  description:
    "Explore RBM Tuition services: home tuition, live online classes, one-to-one coaching, small groups, exam prep, doubt solving, test series and homework help.",
  path: "/services",
  keywords: [
    "home tuition service Delhi NCR",
    "online tuition India",
    "one to one tuition",
    "home tutor service",
  ],
});

const faqs: Faq[] = [
  {
    question: "Which service is right for my child?",
    answer:
      "Most families start with home or online one-to-one tuition. Group classes suit siblings or friends at a similar level, while doubt solving and test series work well alongside an existing coaching programme.",
  },
  {
    question: "Can I book a tutor for just one subject?",
    answer:
      "Yes. Subject-specific tutors are available for maths, science, English, languages, commerce subjects and computer science, from primary classes to Class 12.",
  },
  {
    question: "Are female tutors available?",
    answer:
      "Yes, we arrange female tutors for families who prefer them, subject to availability in your locality. Tell us your preference when you enquire.",
  },
  {
    question: "What if the tutor is not the right fit?",
    answer:
      "You can request a replacement at no extra cost. We would rather find the right match than have a student lose interest in a subject.",
  },
];

export default function ServicesPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.name,
      url: absoluteUrl(`/services/${service.slug}`),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />

      <DirectoryHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        chips={[
          { icon: Sparkles, label: `${services.length} services` },
          { icon: Home, label: "Home & online" },
          { icon: Users, label: "1:1 or small groups" },
          { icon: BadgeCheck, label: "Free demo" },
        ]}
        title={
          <>
            Tuition services built around{" "}
            <span className="text-gold-500">how your child learns</span>
          </>
        }
        description="From one-to-one home tuition to exam-focused test series, choose the format that fits your family's routine."
        image={{
          src: "/photos/group-classes-session.avif",
          alt: "A tutor guiding a small group of students around a laptop and notebook",
        }}
        topTag={{ icon: Sparkles, label: `${services.length} services` }}
        bottomTag={{ icon: Wallet, label: "₹0 demo class" }}
        primaryCta={{ href: "#service-finder", label: "Browse services" }}
        stats={[
          {
            value: (
              <>
                <em>{services.length}</em> services
              </>
            ),
            label: "Formats & academic support",
          },
          {
            value: (
              <>
                <em>1:1</em> or group
              </>
            ),
            label: "Tuition that fits your routine",
          },
          {
            value: (
              <>
                <em>6</em> cities
              </>
            ),
            label: "Delhi NCR + live online",
          },
          {
            value: (
              <>
                <em>₹0</em> demo
              </>
            ),
            label: "On every service",
          },
        ]}
      />

      <section className="section-pad">
        <div className="container-site">
          <div className="sec-head" data-reveal>
            <div className="sec-head-copy">
              <p className="eyebrow">
                <Layers className="ico" />
                What we offer
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="Pick a format, not a package"
                description="Mix services as your child's needs change. Every option starts with a free demo and a clear study plan."
              />
            </div>
            <a href={siteConfig.phoneHref} className="view-link">
              <Phone className="ico" />
              Talk to a counsellor
            </a>
          </div>

          <ServiceCatalog services={services} />

          <CatalogHelp
            icon={MessagesSquare}
            title="Not sure which format fits?"
            description="Share your child's class, board and routine. We'll recommend the right format and arrange a free demo with a matched tutor."
            prep={[
              "Class & board",
              "Subjects",
              "Preferred routine",
              "Home or online",
            ]}
          >
            <EnquireLink href="/#enquire" className="btn-gold">
              Get a format recommendation
              <ArrowRight className="h-4 w-4" />
            </EnquireLink>
            <a href={siteConfig.phoneHref} className="btn-ghost-light">
              <Phone className="h-4 w-4" />
              {siteConfig.phone}
            </a>
          </CatalogHelp>

          <div className="listing-block">
            <FormatComparison />
          </div>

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
                  title="How starting tuition works"
                  description="From your first message to regular, tracked lessons — here is what happens next."
                />
              </div>
            </div>
            <StepsGrid steps={tuitionSteps} />
          </div>

          <DigitalSolutionsBanner />
        </div>
      </section>

      <FaqSection
        items={faqs}
        eyebrow="Service FAQs"
        title="Questions before choosing a service"
        description="Quick answers on formats, tutor fit and switching support."
        helpTitle="Talk to a tuition counsellor"
      />
      <ListingDemoForm
        source="Services listing"
        description="Tell us your child's class, subjects and routine. We'll recommend the right format and arrange a free demo with a matched tutor at home or online."
        prep={["Class or exam", "Subjects", "City & locality", "Preferred routine"]}
      />
    </>
  );
}
