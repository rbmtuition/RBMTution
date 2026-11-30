import { ArrowUpRight, Code2, RefreshCw, Wrench } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const offerings = [
  {
    icon: Code2,
    title: "SaaS MVPs",
    description:
      "Secure first releases with auth, billing, databases and a clear path to scale.",
  },
  {
    icon: Wrench,
    title: "ERP & business portals",
    description:
      "Role-based dashboards and workflows that replace fragile spreadsheets.",
  },
  {
    icon: RefreshCw,
    title: "WordPress to Next.js",
    description:
      "SEO-safe migrations that protect rankings while making pages faster.",
  },
];

const externalLinkProps = {
  href: siteConfig.webSolutionsUrl,
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

export function DigitalSolutionsBanner() {
  return (
    <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-navy-800 bg-navy-950 p-5 text-white sm:mt-8 sm:p-6 md:flex-row md:items-center md:justify-between md:gap-6 lg:p-7">
      <div>
        <p className="text-[10px] font-extrabold tracking-[0.22em] text-teal-300 uppercase">
          Also from RBM
        </p>
        <h3 className="mt-2 text-lg font-semibold text-white sm:text-xl">
          Need a website or app, not a tutor?
        </h3>
        <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-navy-200 sm:text-sm">
          RBM Digital Solution builds SaaS MVPs, ERP portals and Next.js
          migrations for founders and teams.
        </p>
      </div>
      <a
        {...externalLinkProps}
        className="inline-flex w-full items-center justify-center gap-2 self-stretch rounded-full border border-teal-300/40 bg-teal-400/10 px-5 py-2.5 text-[13px] font-bold text-teal-100 transition hover:bg-teal-400 hover:text-navy-950 md:w-auto md:self-auto"
      >
        Explore digital solutions
        <ArrowUpRight className="h-4 w-4 shrink-0" />
      </a>
    </div>
  );
}

export function DigitalSolutionsCards() {
  return (
    <section className="relative mt-12 overflow-hidden rounded-3xl border border-white/10 bg-navy-950 p-5 text-white sm:mt-16 sm:p-7 lg:p-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-10 h-64 w-64 rounded-full bg-teal-400/15 blur-3xl"
      />
      <div className="relative">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-8">
          <div className="max-w-2xl">
            <p className="text-[11px] font-extrabold tracking-[0.24em] text-teal-300 uppercase">
              Also from RBM
            </p>
            <h2 className="mt-2 text-xl leading-tight font-semibold text-white sm:text-2xl lg:text-3xl">
              Digital solutions for founders and teams
            </h2>
            <p className="mt-2 text-[13px] leading-relaxed text-navy-200 sm:text-sm lg:text-base">
              RBM Digital Solution builds SaaS MVPs, custom ERP portals and
              SEO-safe Next.js migrations — with clear scope and weekly working
              previews.
            </p>
          </div>
          <a
            {...externalLinkProps}
            className="inline-flex w-full items-center justify-center gap-2 self-stretch rounded-full bg-teal-400 px-5 py-2.5 text-[13px] font-bold text-navy-950 transition hover:bg-teal-300 sm:px-6 sm:py-3 sm:text-sm md:w-auto md:self-auto"
          >
            Visit RBM Digital Solution
            <ArrowUpRight className="h-4 w-4 shrink-0" />
          </a>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-9 lg:grid-cols-3">
          {offerings.map(({ icon: Icon, title, description }, index) => (
            <div
              key={title}
              className={cn(
                "rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5",
                index === offerings.length - 1 &&
                  offerings.length % 2 === 1 &&
                  "col-span-2 lg:col-span-1",
              )}
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-teal-400/15 text-teal-200 sm:h-10 sm:w-10 sm:rounded-xl">
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
              </span>
              <h3 className="mt-3 text-sm font-semibold text-white sm:mt-4 sm:text-base">
                {title}
              </h3>
              <p className="mt-1.5 text-[12px] leading-relaxed text-navy-200 sm:mt-2 sm:text-[13px]">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
