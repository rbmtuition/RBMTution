"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Search, X } from "lucide-react";
import { CatalogSubjectCard } from "@/components/cards/CatalogSubjectCard";
import type { Subject } from "@/data/subjects";
import { cn } from "@/lib/utils";

const filters = [
  { key: "all", label: "All" },
  { key: "core", label: "School core" },
  { key: "languages", label: "Languages" },
  { key: "commerce", label: "Commerce" },
  { key: "humanities", label: "Humanities" },
  { key: "computers", label: "Computers" },
] as const;

type FilterKey = (typeof filters)[number]["key"];
type CategoryKey = Exclude<FilterKey, "all">;

const categoryOrder: CategoryKey[] = [
  "core",
  "languages",
  "commerce",
  "humanities",
  "computers",
];

const groupLabels: Record<CategoryKey, string> = {
  core: "School core",
  languages: "Languages",
  commerce: "Commerce",
  humanities: "Humanities",
  computers: "Computers & AI",
};

const subjectCategories: Record<string, CategoryKey> = {
  mathematics: "core",
  "applied-mathematics": "core",
  science: "core",
  english: "languages",
  hindi: "languages",
  physics: "core",
  chemistry: "core",
  biology: "core",
  zoology: "core",
  accountancy: "commerce",
  economics: "commerce",
  "business-studies": "commerce",
  "computer-science": "computers",
  "social-science": "humanities",
  civics: "humanities",
  evs: "core",
  "environmental-studies": "core",
  history: "humanities",
  geography: "humanities",
  "political-science": "humanities",
  psychology: "humanities",
  sanskrit: "languages",
  french: "languages",
  german: "languages",
  spanish: "languages",
  entrepreneurship: "commerce",
  "home-science": "core",
  "informatics-practices": "computers",
  "artificial-intelligence": "computers",
  "legal-studies": "humanities",
};

const classBands = [
  { key: "all", label: "All classes", min: 0, max: 12 },
  { key: "1-5", label: "Class 1–5", min: 1, max: 5 },
  { key: "6-8", label: "Class 6–8", min: 6, max: 8 },
  { key: "9-10", label: "Class 9–10", min: 9, max: 10 },
  { key: "11-12", label: "Class 11–12", min: 11, max: 12 },
] as const;

type ClassBandKey = (typeof classBands)[number]["key"];

const subjectKeywords: Record<string, string[]> = {
  mathematics: ["maths", "math"],
  "applied-mathematics": ["applied maths", "applied math"],
  "computer-science": ["cs", "coding", "python"],
  "informatics-practices": ["ip", "python", "sql"],
  "artificial-intelligence": ["ai", "coding"],
  "social-science": ["sst"],
  "environmental-studies": ["evs", "environment"],
  "political-science": ["pol science"],
  "business-studies": ["business"],
  "home-science": ["home sci"],
  "legal-studies": ["law"],
};

function classNumbers(classes: string) {
  if (/nursery/i.test(classes)) {
    return Array.from({ length: 12 }, (_, index) => index + 1);
  }

  const range = classes.match(/(\d+)\s*-\s*(\d+)/);
  if (!range) return [];

  const start = Number(range[1]);
  const end = Number(range[2]);
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

function classSearchTerms(classes: string) {
  return classNumbers(classes).flatMap((number) => [
    `class ${number}`,
    `classes ${number}`,
  ]);
}

function matchesQuery(searchText: string, tokens: string[]) {
  if (tokens.length === 0) return true;
  return tokens.every((token) => searchText.includes(token));
}

export function SubjectCatalog({ subjects }: { subjects: Subject[] }) {
  const [active, setActive] = useState<FilterKey>("all");
  const [activeClass, setActiveClass] = useState<ClassBandKey>("all");
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const tokens = useMemo(
    () => normalizedQuery.split(/\s+/).filter(Boolean),
    [normalizedQuery],
  );

  const indexedSubjects = useMemo(
    () =>
      subjects.map((subject) => ({
        subject,
        category: subjectCategories[subject.slug],
        numbers: classNumbers(subject.classes),
        searchText: [
          subject.name,
          subject.blurb,
          subject.classes,
          ...(subjectKeywords[subject.slug] ?? []),
          ...classSearchTerms(subject.classes),
        ]
          .join(" ")
          .toLowerCase(),
      })),
    [subjects],
  );

  const counts = useMemo(() => {
    const next: Record<FilterKey, number> = {
      all: subjects.length,
      core: 0,
      languages: 0,
      commerce: 0,
      humanities: 0,
      computers: 0,
    };

    for (const subject of subjects) {
      const category = subjectCategories[subject.slug];
      if (category) next[category] += 1;
    }

    return next;
  }, [subjects]);

  const activeBand = classBands.find((band) => band.key === activeClass);

  const visible = useMemo(
    () =>
      indexedSubjects
        .filter(({ subject, category, numbers, searchText }) => {
          const inCategory = active === "all" || category === active;
          const inClass =
            activeClass === "all" ||
            numbers.some(
              (number) =>
                number >= (activeBand?.min ?? 0) &&
                number <= (activeBand?.max ?? 12),
            );
          return (
            inCategory && inClass && matchesQuery(searchText, tokens)
          );
        })
        .map(({ subject }) => subject),
    [active, activeBand, activeClass, indexedSubjects, tokens],
  );

  const groupedVisible = useMemo(
    () =>
      categoryOrder
        .map((category) => ({
          key: category,
          label: groupLabels[category],
          items: visible.filter(
            (subject) => subjectCategories[subject.slug] === category,
          ),
        }))
        .filter((group) => group.items.length > 0),
    [visible],
  );

  const activeLabel = filters.find((filter) => filter.key === active)?.label;
  const activeClassLabel = classBands.find(
    (band) => band.key === activeClass,
  )?.label;

  function handleQueryChange(value: string) {
    setQuery(value);
    if (value.trim() && active !== "all") setActive("all");
  }

  function reset() {
    setActive("all");
    setActiveClass("all");
    setQuery("");
  }

  return (
    <div
      id="subject-finder"
      className="catalog subject-catalog scroll-mt-24"
      data-reveal="fade"
    >
      <div
        className="finder-quick"
        role="group"
        aria-label="Filter subjects by class"
      >
        <span className="finder-quick-label">Find by class</span>
        {classBands.map((band) => (
          <button
            key={band.key}
            type="button"
            onClick={() => setActiveClass(band.key)}
            aria-pressed={activeClass === band.key}
            className={cn(
              "finder-quick-btn",
              activeClass === band.key && "is-active",
            )}
          >
            {band.label}
          </button>
        ))}
      </div>

      <div className="catalog-bar">
        <div
          className="catalog-tabs"
          role="group"
          aria-label="Filter subjects by stream"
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
            placeholder="Search subject or class"
            aria-label="Search subjects"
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
          Showing <strong>{visible.length}</strong> of {subjects.length}{" "}
          subjects
          {active !== "all" && activeLabel ? (
            <>
              {" "}
              in <strong>{activeLabel}</strong>
            </>
          ) : null}
          {activeClass !== "all" && activeClassLabel ? (
            <>
              {" "}
              for <strong>{activeClassLabel}</strong>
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
          Home &amp; online tuition
        </span>
      </div>

      {visible.length ? (
        active === "all" ? (
          <div className="subj-groups">
            {groupedVisible.map((group) => (
              <section
                key={group.key}
                className="subj-group"
                data-category={group.key}
                aria-labelledby={`subjects-${group.key}`}
              >
                <div className="subj-group-head">
                  <h3 id={`subjects-${group.key}`}>{group.label}</h3>
                  <span>
                    {group.items.length}{" "}
                    {group.items.length === 1 ? "subject" : "subjects"}
                  </span>
                </div>
                <div className="subj-grid">
                  {group.items.map((subject) => (
                    <CatalogSubjectCard
                      key={subject.slug}
                      subject={subject}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="subj-group" data-category={active}>
            <div className="subj-grid">
              {visible.map((subject) => (
                <CatalogSubjectCard key={subject.slug} subject={subject} />
              ))}
            </div>
          </div>
        )
      ) : (
        <div className="catalog-empty">
          <span className="catalog-empty-ico">
            <Search className="ico" aria-hidden="true" />
          </span>
          <h3>No subjects match your search</h3>
          <p>
            Try another subject, class or board — or clear the filters to see
            all {subjects.length} subjects.
          </p>
          <button type="button" className="btn-navy" onClick={reset}>
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
