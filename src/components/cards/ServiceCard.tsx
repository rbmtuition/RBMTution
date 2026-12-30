import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { DataIcon } from "@/components/ui/DataIcon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-[22px] border border-[rgba(9,12,17,0.1)] bg-white p-4 transition duration-200 hover:-translate-y-1 hover:border-navy-950/40 hover:shadow-card active:scale-[0.98] sm:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[13px] bg-navy-950 text-gold-500 transition duration-300 group-hover:-rotate-3 group-hover:scale-105 sm:h-11 sm:w-11">
          <DataIcon name={service.icon} className="h-[18px] w-[18px] sm:h-5 sm:w-5" />
        </span>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-navy-400 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold-600" />
      </div>
      <h3 className="mt-4 text-[1.02rem] leading-snug font-extrabold tracking-[-0.025em] sm:text-[1.15rem]">
        {service.shortName}
      </h3>
      <p className="mt-1.5 flex-1 text-xs leading-[1.6] text-muted sm:text-[13.5px]">
        {service.blurb}
      </p>
    </Link>
  );
}
