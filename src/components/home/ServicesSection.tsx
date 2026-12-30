import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers } from "lucide-react";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/data/services";

const homeServiceSlugs = [
  "home-tuition",
  "online-tuition",
  "group-classes",
  "exam-preparation",
];

const homeServices = homeServiceSlugs.flatMap((slug) => {
  const service = services.find((item) => item.slug === slug);
  return service ? [service] : [];
});

export function ServicesSection() {
  return (
    <section id="services" className="section-lean tone-cream">
      <div className="container-site">
        <div className="sec-head" data-reveal>
          <div className="sec-head-copy">
            <p className="eyebrow">
              <Layers className="ico" />
              Services
            </p>
            <SectionHeading
              reveal={false}
              className="mt-0"
              title="Choose how your child learns"
              description="Home tuition, live online classes, small group batches and exam preparation — pick the support your child actually needs."
            />
          </div>
          <Link href="/services" className="view-link">
            Explore services
            <ArrowUpRight className="ico" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {homeServices.map((service, index) => (
            <div
              key={service.slug}
              data-reveal="scale"
              style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
              className="h-full"
            >
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
