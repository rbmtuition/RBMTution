import Link from "next/link";
import type { Subject } from "@/data/subjects";
import { DataIcon } from "@/components/ui/DataIcon";

export function SubjectCard({ subject }: { subject: Subject }) {
  return (
    <Link
      href={`/subjects/${subject.slug}`}
      className="group flex items-center gap-2 rounded-xl border border-navy-100 bg-white px-3 py-3 transition duration-200 hover:-translate-y-0.5 hover:border-gold-300 hover:shadow-card sm:gap-3 sm:px-4 sm:py-3.5"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-navy-50 text-navy-800 transition group-hover:bg-navy-900 group-hover:text-gold-400 sm:h-9 sm:w-9">
        <DataIcon name={subject.icon} className="h-4 w-4" />
      </span>
      <span className="min-w-0 text-xs leading-snug font-bold text-navy-900 sm:text-sm">
        {subject.name}
      </span>
    </Link>
  );
}
