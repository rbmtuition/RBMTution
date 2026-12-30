import type { CSSProperties } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { LocationCard } from "@/components/cards/LocationCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { cities, totalAreas } from "@/data/locations";

export function LocationsSection() {
  return (
    <section id="locations" className="section-pad tone-cream">
      <div className="container-site">
        <div className="sec-head" data-reveal>
          <div className="sec-head-copy">
            <p className="eyebrow">
              <MapPin className="ico" />
              Locations
            </p>
            <SectionHeading
              reveal={false}
              className="mt-0"
              title="Local tutors, close to home"
              description={`Home tuition across ${totalAreas}+ neighbourhoods in Delhi NCR. Pick your city to see the areas we cover and the subjects in demand nearby.`}
            />
          </div>
          <Link href="/locations" className="view-link">
            All locations
            <ArrowUpRight className="ico" />
          </Link>
        </div>

        <div className="loc-grid">
          {cities.map((city, index) => (
            <div
              key={city.slug}
              data-reveal="scale"
              style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
              className="h-full"
            >
              <LocationCard city={city} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
