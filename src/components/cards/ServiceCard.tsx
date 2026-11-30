import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/data/services";
import { DataIcon } from "@/components/ui/DataIcon";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-4 transition duration-300 hover:border-gold-300 hover:bg-cream/60 sm:p-5"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-100 text-navy-900 sm:h-10 sm:w-10">
          <DataIcon name={service.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
        </span>
        <ArrowUpRight className="h-4 w-4 text-navy-300 transition group-hover:text-gold-600" />
      </div>
      <h3 className="mt-3 text-[15px] font-semibold sm:mt-4 sm:text-[17px]">
        {service.shortName}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-muted sm:mt-1.5 sm:text-sm">
        {service.blurb}
      </p>
    </Link>
  );
}
