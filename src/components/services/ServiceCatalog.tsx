"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Search, X } from "lucide-react";
import { CatalogServiceCard } from "@/components/cards/CatalogServiceCard";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

const filters = [
  { key: "all", label: "All services" },
  { key: "format", label: "Learning formats" },
  { key: "support", label: "Academic support" },
] as const;

type FilterKey = (typeof filters)[number]["key"];

const serviceCategories: Record<string, FilterKey[]> = {
  "home-tuition": ["format"],
  "online-tuition": ["format"],
  "group-classes": ["format"],
  "one-to-one-tuition": ["format"],
  "exam-preparation": ["support"],
  "doubt-solving": ["support"],
  "test-series": ["support"],
  "homework-assistance": ["support"],
};

function matchesQuery(service: Service, query: string) {
  if (!query) return true;
  return [service.name, service.shortName, service.blurb, service.keyword].some(
    (value) => value.toLowerCase().includes(query),
  );
}

export function ServiceCatalog({ services }: { services: Service[] }) {
  const [active, setActive] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const counts = useMemo(() => {
    const next: Record<FilterKey, number> = {
      all: services.length,
      format: 0,
      support: 0,
    };

    for (const service of services) {
      for (const category of serviceCategories[service.slug] ?? []) {
        next[category] += 1;
      }
    }

    return next;
  }, [services]);

  const visible = useMemo(
    () =>
      services.filter((service) => {
        const inCategory =
          active === "all" ||
          (serviceCategories[service.slug] ?? []).includes(active);
        return inCategory && matchesQuery(service, normalizedQuery);
      }),
    [active, normalizedQuery, services],
  );

  const activeLabel = filters.find((filter) => filter.key === active)?.label;

  function reset() {
    setActive("all");
    setQuery("");
  }

  return (
    <div id="service-finder" className="catalog scroll-mt-24" data-reveal="fade">
      <div className="catalog-bar">
        <div
          className="catalog-tabs"
          role="group"
          aria-label="Filter services by type"
        >
          {filters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActive(filter.key)}
              aria-pressed={active === filter.key}
              className={cn(
                "catalog-tab",
                active === filter.key && "is-active",
              )}
            >
              {filter.label}
              <span className="catalog-tab-count">{counts[filter.key]}</span>
            </button>
          ))}
        </div>

        <label className="catalog-search">
          <Search className="ico" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search service or format"
            aria-label="Search services"
            autoComplete="off"
          />
          {query ? (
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

      <div className="catalog-meta">
        <p role="status" aria-live="polite">
          Showing <strong>{visible.length}</strong> of {services.length}{" "}
          services
          {active !== "all" && activeLabel ? (
            <>
              {" "}
              in <strong>{activeLabel}</strong>
            </>
          ) : null}
          {normalizedQuery ? (
            <>
              {" "}
              for &ldquo;{query.trim()}&rdquo;
            </>
          ) : null}
        </p>
        <span className="catalog-meta-note">
          <CheckCircle2 className="ico" aria-hidden="true" />
          Free demo on every service
        </span>
      </div>

      {visible.length ? (
        <div className="svc-grid">
          {visible.map((service) => (
            <CatalogServiceCard key={service.slug} service={service} />
          ))}
        </div>
      ) : (
        <div className="catalog-empty">
          <span className="catalog-empty-ico">
            <Search className="ico" aria-hidden="true" />
          </span>
          <h3>No services match your search</h3>
          <p>
            Try a different service or format — or clear the filters to see all{" "}
            {services.length} services.
          </p>
          <button type="button" className="btn-navy" onClick={reset}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
