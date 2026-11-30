import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";

export function SidebarNavCard({
  title = "Explore",
  parent,
  items,
  currentHref,
}: {
  title?: string;
  parent: { label: string; href: string };
  items: Array<{ label: string; href: string }>;
  currentHref: string;
}) {
  const currentItem = items.find((item) => item.href === currentHref);
  const visibleItems = currentItem
    ? [currentItem, ...items.filter((item) => item.href !== currentHref).slice(0, 5)]
    : items.slice(0, 6);

  return (
    <nav
      aria-label="Related pages"
      className="rounded-2xl border border-navy-100 bg-white p-4 shadow-card"
    >
      <p className="font-sans text-[10px] font-extrabold tracking-[0.18em] text-navy-900 uppercase">
        {title}
      </p>
      <Link
        href={parent.href}
        aria-current="location"
        className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-gold-50 px-3 py-2 text-[12px] font-bold text-gold-700 ring-1 ring-gold-100 transition hover:bg-gold-100"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        All {parent.label}
      </Link>
      <div className="mt-2 grid gap-1.5">
        {visibleItems.map((item) => {
          const selected = item.href === currentHref;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={selected ? "page" : undefined}
              className={cn(
                "flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-[12px] leading-snug transition",
                selected
                  ? "bg-navy-900 font-bold text-white"
                  : "bg-cream/70 font-semibold text-navy-900 hover:bg-gold-100",
              )}
            >
              {item.label}
              {selected ? (
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
              ) : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
