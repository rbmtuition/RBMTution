import type { CSSProperties } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type Step = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function StepsGrid({ steps }: { steps: Step[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
      {steps.map(({ icon: Icon, title, description }, index) => (
        <div
          key={title}
          data-reveal="scale"
          style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
          className={cn(
            "rounded-2xl border border-navy-100 bg-cream/60 p-4 sm:p-5",
            index === steps.length - 1 &&
              steps.length % 2 === 1 &&
              "col-span-2 lg:col-span-1",
          )}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-900 text-gold-400 sm:h-10 sm:w-10 sm:rounded-xl">
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <h3 className="mt-3 text-sm font-bold sm:mt-4 sm:text-base">
            {title}
          </h3>
          <p className="mt-1.5 text-[12px] leading-relaxed text-muted sm:mt-2 sm:text-[13px]">
            {description}
          </p>
        </div>
      ))}
    </div>
  );
}
