import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import type { City } from "@/data/locations";

export function LocationCard({ city }: { city: City }) {
  const shownAreas = city.areas.slice(0, 4);
  const remaining = city.areas.length - shownAreas.length;

  return (
    <div className="flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-4 shadow-card sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-gold-400 sm:h-10 sm:w-10">
            <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <div className="min-w-0">
            <h3 className="text-base font-semibold sm:text-lg">{city.name}</h3>
            <p className="text-[11px] leading-snug font-semibold text-muted sm:text-xs">
              {city.areas.length > 0
                ? `${city.areas.length} key areas covered`
                : "City-wide coverage"}
            </p>
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted sm:mt-4 sm:text-sm">
        {city.tagline}
      </p>

      {shownAreas.length > 0 ? (
        <div className="mt-3 flex flex-wrap gap-1 sm:mt-4 sm:gap-1.5">
          {shownAreas.map((area) => (
            <Link
              key={area.slug}
              href={`/locations/${city.slug}/${area.slug}`}
              className="rounded-full bg-cream px-2 py-1 text-[10px] font-semibold text-navy-800 transition hover:bg-gold-100 hover:text-navy-900 sm:px-2.5 sm:text-[11px]"
            >
              {area.name}
            </Link>
          ))}
          {remaining > 0 ? (
            <span className="rounded-full bg-cream px-2 py-1 text-[10px] font-semibold text-muted sm:px-2.5 sm:text-[11px]">
              +{remaining} more
            </span>
          ) : null}
        </div>
      ) : null}

      <Link
        href={`/locations/${city.slug}`}
        className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-navy-900 transition hover:text-gold-600 sm:mt-5 sm:gap-1.5 sm:text-sm"
      >
        <span className="min-w-0">Home tuition in {city.name}</span>
        <ArrowRight className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
      </Link>
    </div>
  );
}
