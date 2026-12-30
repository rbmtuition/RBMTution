"use client";

import Link from "next/link";
import { useId, useMemo, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Search,
  X,
} from "lucide-react";
import type { City } from "@/data/locations";
import { cityAliases, locationAliases } from "@/data/locationAliases";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const PREVIEW_COUNT = 8;

function normalizeSearch(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\bsec\b/g, "sector")
    .replace(/\s+/g, " ")
    .trim();
}

function initials(value: string) {
  const words = value.split(/\s+/).filter(Boolean);
  if (words.length < 2) return "";
  return words.map((word) => word[0]).join("");
}

function matchesSearch(haystack: string, tokens: string[], compactQuery: string) {
  if (tokens.length === 0) return true;
  const compactHaystack = haystack.replace(/\s+/g, "");
  return (
    tokens.every((token) => haystack.includes(token)) ||
    compactHaystack.includes(compactQuery)
  );
}

export function LocationsDirectory({
  cities,
  totalAreas,
}: {
  cities: City[];
  totalAreas: number;
}) {
  const searchId = useId();
  const hintId = useId();
  const [query, setQuery] = useState("");
  const [activeCity, setActiveCity] = useState("all");
  const [expandedCities, setExpandedCities] = useState<Set<string>>(
    () => new Set(),
  );

  const indexedCities = useMemo(
    () =>
      cities.map((city) => {
        const citySearch = normalizeSearch(
          [city.name, ...(cityAliases[city.slug] ?? [])].join(" "),
        );

        return {
          ...city,
          areas: city.areas.map((area) => ({
            ...area,
            searchText: normalizeSearch(
              [
                citySearch,
                area.name,
                area.name.replace(/\bSector\b/g, "Sec"),
                initials(area.name),
                ...(locationAliases[`${city.slug}/${area.slug}`] ?? []),
              ].join(" "),
            ),
          })),
        };
      }),
    [cities],
  );

  const visibleCities = useMemo(() => {
    const normalizedQuery = normalizeSearch(query);
    const tokens = normalizedQuery.split(" ").filter(Boolean);
    const compactQuery = normalizedQuery.replace(/\s+/g, "");

    return indexedCities
      .filter((city) => activeCity === "all" || city.slug === activeCity)
      .map((city) => ({
        ...city,
        areas: city.areas.filter((area) =>
          matchesSearch(area.searchText, tokens, compactQuery),
        ),
      }))
      .filter((city) => tokens.length === 0 || city.areas.length > 0);
  }, [activeCity, indexedCities, query]);

  const trimmedQuery = query.trim();
  const isSearching = trimmedQuery.length > 0;
  const hasFilters = isSearching || activeCity !== "all";
  const selectedCity = cities.find((city) => city.slug === activeCity);
  const resultCount = visibleCities.reduce(
    (count, city) => count + city.areas.length,
    0,
  );

  const resultLabel = isSearching
    ? visibleCities.length === 0
      ? `No localities match “${trimmedQuery}”`
      : `${resultCount} ${
          resultCount === 1 ? "locality" : "localities"
        } match “${trimmedQuery}”${
          selectedCity ? ` in ${selectedCity.name}` : ""
        }`
    : selectedCity
      ? `${resultCount} localities in ${selectedCity.name}`
      : `${totalAreas} localities across ${cities.length} cities`;

  function toggleCity(slug: string) {
    setExpandedCities((current) => {
      const next = new Set(current);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  }

  function clearFilters() {
    setQuery("");
    setActiveCity("all");
  }

  return (
    <div
      id="locality-directory"
      className="catalog loc-dir scroll-mt-24"
      data-reveal="fade"
    >
      <div className="catalog-bar">
        <div
          className="catalog-tabs"
          role="group"
          aria-label="Filter localities by city"
        >
          <button
            type="button"
            onClick={() => setActiveCity("all")}
            aria-pressed={activeCity === "all"}
            className={cn(
              "catalog-tab",
              activeCity === "all" && "is-active",
            )}
          >
            All
            <span className="catalog-tab-count">{totalAreas}</span>
          </button>
          {cities.map((city) => (
            <button
              key={city.slug}
              type="button"
              onClick={() => setActiveCity(city.slug)}
              aria-pressed={activeCity === city.slug}
              className={cn(
                "catalog-tab",
                activeCity === city.slug && "is-active",
              )}
            >
              {city.name}
              <span className="catalog-tab-count">{city.areas.length}</span>
            </button>
          ))}
        </div>

        <label className="catalog-search" htmlFor={searchId}>
          <Search className="ico" aria-hidden="true" />
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search locality, sector or e.g. GK"
            aria-label="Search localities"
            aria-describedby={hintId}
            autoComplete="off"
            spellCheck={false}
          />
          {query.length > 0 ? (
            <button
              type="button"
              className="catalog-search-clear"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              <X className="ico" aria-hidden="true" />
            </button>
          ) : null}
        </label>
      </div>

      <p id={hintId} className="loc-search-hint">
        Try “GK”, “Sector 62”, “Indirapuram”, “Gurugram” or “Noida Extension”.
      </p>

      <div className="catalog-meta">
        <p role="status" aria-live="polite">
          {resultLabel}
        </p>
        {hasFilters ? (
          <button type="button" onClick={clearFilters} className="loc-clear-btn">
            Clear filters
          </button>
        ) : (
          <span className="catalog-meta-note">
            <MapPin className="ico" aria-hidden="true" />
            Home tutors across {cities.length} cities
          </span>
        )}
      </div>

      {visibleCities.length === 0 ? (
        <div className="catalog-empty">
          <span className="catalog-empty-ico">
            <MapPin className="ico" aria-hidden="true" />
          </span>
          <h3>No locality found for “{trimmedQuery}”</h3>
          <p>
            We may still have a tutor nearby. Tell us your sector, society or
            nearest landmark.
          </p>
          <div className="catalog-empty-actions">
            <Link href="/contact" className="btn-navy">
              Ask about your area
            </Link>
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              WhatsApp us
            </a>
          </div>
          <button
            type="button"
            onClick={clearFilters}
            className="loc-empty-clear"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <div className="loc-dir-grid">
            {visibleCities.map((city) => {
              const expanded = expandedCities.has(city.slug);
              const listId = `areas-${city.slug}`;
              const titleId = `city-${city.slug}-title`;

              return (
                <section
                  key={city.slug}
                  className="loc-dir-panel"
                  aria-labelledby={titleId}
                >
                  <div className="loc-dir-head">
                    <div className="loc-dir-title">
                      <span className="loc-dir-pin" aria-hidden="true">
                        <MapPin className="ico" />
                      </span>
                      <div>
                        <h3 id={titleId}>
                          <Link href={`/locations/${city.slug}`}>
                            {city.name}
                          </Link>
                        </h3>
                        <p>
                          {city.areas.length}{" "}
                          {city.areas.length === 1
                            ? "locality"
                            : "localities"}{" "}
                          {isSearching ? "matched" : "covered"}
                        </p>
                      </div>
                    </div>
                    <Link
                      href={`/locations/${city.slug}`}
                      className="loc-dir-city-link"
                    >
                      City page
                      <ArrowRight className="ico" aria-hidden="true" />
                    </Link>
                  </div>

                  <p className="loc-dir-tagline">{city.tagline}</p>

                  {city.areas.length > 0 ? (
                    <ul id={listId} className="loc-dir-areas">
                      {city.areas.map((area, index) => {
                        const hidden =
                          !isSearching &&
                          !expanded &&
                          index >= PREVIEW_COUNT;

                        return (
                          <li
                            key={area.slug}
                            className={cn(hidden && "is-hidden")}
                          >
                            <Link
                              href={`/locations/${city.slug}/${area.slug}`}
                              title={`Home tuition in ${area.name}`}
                              className="loc-dir-area"
                            >
                              {area.name}
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="loc-dir-note">
                      City-wide coverage. Contact us with your sector or
                      society.
                    </p>
                  )}

                  {city.areas.length > PREVIEW_COUNT && !isSearching ? (
                    <button
                      type="button"
                      onClick={() => toggleCity(city.slug)}
                      aria-expanded={expanded}
                      aria-controls={listId}
                      className="loc-dir-toggle"
                    >
                      {expanded
                        ? "Show fewer"
                        : `View all ${city.areas.length} localities`}
                      <ChevronDown
                        className={cn(expanded && "rotate-180")}
                        aria-hidden="true"
                      />
                    </button>
                  ) : null}
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
