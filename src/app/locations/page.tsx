import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Home,
  MapPin,
  MessagesSquare,
  Phone,
  Sparkles,
  Wallet,
} from "lucide-react";
import { LocalityMatch } from "@/components/locations/LocalityMatch";
import { LocationsDirectory } from "@/components/locations/LocationsDirectory";
import { CatalogHelp } from "@/components/page/CatalogHelp";
import { DirectoryHero } from "@/components/page/DirectoryHero";
import { ListingDemoForm } from "@/components/page/ListingDemoForm";
import { FaqSection } from "@/components/ui/FaqSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq } from "@/data/faqs";
import {
  cities,
  locationImage,
  totalAreas,
} from "@/data/locations";
import { siteConfig } from "@/data/site";
import { absoluteUrl, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Home Tuition Locations in Delhi NCR",
  description:
    "Find verified home tutors by locality across Delhi, Noida, Greater Noida, Gurgaon, Ghaziabad and Faridabad. Browse areas and book a free demo class.",
  path: "/locations",
  keywords: [
    "home tutor near me Delhi NCR",
    "home tuition Delhi",
    "home tuition Noida",
    "home tuition Gurgaon",
  ],
});

const faqs: Faq[] = [
  {
    question: "How do I know if a tutor is available in my area?",
    answer:
      "Share your locality, class and subjects through the enquiry form or call us. We confirm local tutor availability before arranging the free demo.",
  },
  {
    question: "Do you cover areas not listed on this page?",
    answer:
      "The listed areas are where we receive the most requests, but coverage extends across Delhi NCR. If your locality is not listed, ask us — we may still have a tutor nearby or can offer online classes.",
  },
  {
    question: "Are tutors available in nearby cities?",
    answer:
      "We currently arrange home tuition across Delhi, Noida, Greater Noida, Gurgaon, Ghaziabad and Faridabad, with online tuition available across India.",
  },
  {
    question: "Is there a travel or locality charge?",
    answer:
      "Fees are agreed before classes begin and depend on the class, subjects, session frequency and location. There are no hidden charges added later.",
  },
];

export default function LocationsPage() {
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: cities.map((city, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `Home tuition in ${city.name}`,
      url: absoluteUrl(`/locations/${city.slug}`),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />

      <DirectoryHero
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Locations" }]}
        chips={[
          { icon: MapPin, label: `${cities.length} cities` },
          { icon: Sparkles, label: `${totalAreas} localities` },
          { icon: GraduationCap, label: "Nursery to Class 12" },
          { icon: Home, label: "Home & online" },
        ]}
        title={
          <>
            Home tutors across Delhi NCR,{" "}
            <span className="text-gold-500">close to where you live</span>
          </>
        }
        description="Search localities across Delhi NCR, or choose a city to check coverage, popular subjects and how tutor matching works in your area."
        image={locationImage}
        topTag={{ icon: MapPin, label: `${cities.length} cities` }}
        bottomTag={{ icon: Wallet, label: "₹0 demo class" }}
        primaryCta={{ href: "#locality-directory", label: "Search localities" }}
        stats={[
          {
            value: (
              <>
                <em>{cities.length}</em> cities
              </>
            ),
            label: "Delhi NCR coverage",
          },
          {
            value: (
              <>
                <em>{totalAreas}</em> localities
              </>
            ),
            label: "Neighbourhood-level matching",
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
                <em>₹0</em> demo
              </>
            ),
            label: "At home or online",
          },
        ]}
      />

      <section className="section-pad">
        <div className="container-site">
          <div className="sec-head" data-reveal>
            <div className="sec-head-copy">
              <p className="eyebrow">
                <MapPin className="ico" />
                Cities &amp; localities
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="Find home tuition near you"
                description={`Search ${totalAreas} localities across Delhi NCR, or choose a city to see covered sectors and areas.`}
              />
            </div>
            <a href={siteConfig.phoneHref} className="view-link">
              <Phone className="ico" />
              Talk to a counsellor
            </a>
          </div>

          <LocationsDirectory cities={cities} totalAreas={totalAreas} />

          <CatalogHelp
            icon={MessagesSquare}
            title="Can't find your locality?"
            description="Tell us your sector, society or nearest landmark and we will check tutor availability nearby."
            prep={[
              "Sector or society",
              "Class",
              "Subject",
              "Preferred timing",
            ]}
          >
            <Link href="/contact#contact-form" className="btn-gold">
              Ask about your area
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href={siteConfig.phoneHref} className="btn-ghost-light">
              <Phone className="h-4 w-4" />
              {siteConfig.phone}
            </a>
          </CatalogHelp>

          <LocalityMatch />
        </div>
      </section>

      <FaqSection
        items={faqs}
        eyebrow="Location FAQs"
        title="Questions about coverage and availability"
        description="Quick answers on local coverage, travel charges and demo classes."
        helpTitle="Check tutor availability"
      />
      <ListingDemoForm
        source="Locations listing"
        description="Share your sector, society or nearest landmark with the class and subjects. We'll confirm local availability and arrange a free demo at home or online."
        prep={["Sector or locality", "Class", "Subject", "Preferred timing"]}
      />
    </>
  );
}
