"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Search, X } from "lucide-react";
import { CatalogCourseCard } from "@/components/cards/CatalogCourseCard";
import type { Course } from "@/data/courses";
import { cn } from "@/lib/utils";

const filters = [
  { key: "all", label: "All programmes" },
  { key: "school", label: "Class 1–10" },
  { key: "senior", label: "Class 11–12" },
  { key: "entrance", label: "Entrance & foundation" },
  { key: "boards", label: "Boards & revision" },
] as const;

type FilterKey = (typeof filters)[number]["key"];

const courseCategories: Record<string, Exclude<FilterKey, "all">> = {
  "class-1-5": "school",
  "class-6-8": "school",
  "class-9-10": "school",
  "class-11-12-science": "senior",
  "class-11-12-commerce": "senior",
  "class-11-12-humanities": "senior",
  jee: "entrance",
  neet: "entrance",
  cuet: "entrance",
  foundation: "entrance",
  "board-exam-preparation": "boards",
  "crash-course": "boards",
};

function matchesQuery(course: Course, query: string) {
  if (!query) return true;
  return [
    course.name,
    course.shortName,
    course.blurb,
    course.label,
    ...course.keywords,
  ].some((value) => value.toLowerCase().includes(query));
}

export function CourseCatalog({ courses }: { courses: Course[] }) {
  const [active, setActive] = useState<FilterKey>("all");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const counts = useMemo(() => {
    const next: Record<FilterKey, number> = {
      all: courses.length,
      school: 0,
      senior: 0,
      entrance: 0,
      boards: 0,
    };

    for (const course of courses) {
      const category = courseCategories[course.slug];
      if (category) next[category] += 1;
    }

    return next;
  }, [courses]);

  const visible = useMemo(
    () =>
      courses.filter((course) => {
        const inCategory =
          active === "all" || courseCategories[course.slug] === active;
        return inCategory && matchesQuery(course, normalizedQuery);
      }),
    [active, courses, normalizedQuery],
  );

  const activeLabel = filters.find((filter) => filter.key === active)?.label;

  function handleQueryChange(value: string) {
    setQuery(value);
    if (value.trim() && active !== "all") setActive("all");
  }

  function reset() {
    setActive("all");
    setQuery("");
  }

  return (
    <div
      id="course-finder"
      className="catalog scroll-mt-24"
      data-reveal="fade"
    >
      <div className="catalog-bar">
        <div
          className="catalog-tabs"
          role="group"
          aria-label="Filter programmes by category"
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
            onChange={(event) => handleQueryChange(event.target.value)}
            placeholder="Search class, exam or subject"
            aria-label="Search programmes"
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
          Showing <strong>{visible.length}</strong> of {courses.length}{" "}
          programmes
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
          Free demo on every programme
        </span>
      </div>

      {visible.length ? (
        <div className="catalog-grid">
          {visible.map((course) => (
            <CatalogCourseCard key={course.slug} course={course} />
          ))}
        </div>
      ) : (
        <div className="catalog-empty">
          <span className="catalog-empty-ico">
            <Search className="ico" aria-hidden="true" />
          </span>
          <h3>No programmes match your search</h3>
          <p>
            Try a different class, exam or subject — or clear the filters to see
            all {courses.length} programmes.
          </p>
          <button type="button" className="btn-navy" onClick={reset}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
