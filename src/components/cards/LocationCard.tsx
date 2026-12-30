import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { City } from "@/data/locations";

export function LocationCard({ city }: { city: City }) {
  const shownAreas = city.areas.slice(0, 4);
  const remaining = city.areas.length - shownAreas.length;

  return (
    <div className="loc-card">
      <div className="loc-top">
        <MapPin aria-hidden="true" />
        <span>
          {city.areas.length > 0
            ? `${city.areas.length} key areas covered`
            : "City-wide coverage"}
        </span>
      </div>

      <h3>{city.name}</h3>
      <p className="loc-tagline">{city.tagline}</p>

      {shownAreas.length > 0 ? (
        <div className="loc-areas">
          {shownAreas.map((area) => (
            <Link
              key={area.slug}
              href={`/locations/${city.slug}/${area.slug}`}
            >
              {area.name}
            </Link>
          ))}
          {remaining > 0 ? <span>+{remaining} more</span> : null}
        </div>
      ) : null}

      <Link href={`/locations/${city.slug}`} className="loc-link">
        <span className="min-w-0">Home tuition in {city.name}</span>
        <ArrowRight className="ico" />
      </Link>
    </div>
  );
}
