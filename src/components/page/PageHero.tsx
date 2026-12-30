import Image from "next/image";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

type HeroImage = {
  src: string;
  alt: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  meta?: string;
  breadcrumbs: Crumb[];
  highlights?: string[];
  enquireHref?: string;
  showCta?: boolean;
  className?: string;
  image?: HeroImage;
};

export function PageHero({
  eyebrow,
  title,
  description,
  meta,
  breadcrumbs,
  highlights,
  enquireHref = "/#enquire",
  showCta = true,
  className,
  image,
}: PageHeroProps) {
  return (
    <section
      className={cn(
        "hero-surface relative overflow-hidden text-white",
        className,
      )}
    >
      <div className="container-site relative z-10 py-9 sm:py-12 lg:py-16">
        <Breadcrumbs items={breadcrumbs} />

        <div
          className={cn(
            "mt-6",
            image &&
              "grid gap-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-center lg:gap-12",
          )}
        >
          <div className="max-w-4xl animate-fade-up">
            <p className="eyebrow">
              {eyebrow}
            </p>
            <h1 className="mt-3 text-[2.25rem] leading-[1.02] font-extrabold tracking-[-0.045em] text-white sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>
            {description ? (
              <p className="mt-5 max-w-[620px] text-[16.5px] leading-[1.65] text-[#b8c1cf]">
                {description}
              </p>
            ) : null}
            {meta ? (
              <p className="mt-3 text-[11px] font-extrabold tracking-[0.1em] text-gold-300 uppercase">
                {meta}
              </p>
            ) : null}

            {showCta ? (
              <div className="mt-7 flex flex-wrap gap-3">
                <EnquireLink href={enquireHref} className="btn-gold">
                  Book a free demo
                  <ArrowRight className="h-4 w-4" />
                </EnquireLink>
                <a href={siteConfig.phoneHref} className="btn-ghost-light">
                  <Phone className="h-4 w-4" />
                  {siteConfig.phone}
                </a>
              </div>
            ) : null}

            {highlights?.length ? (
              <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-semibold text-[#d3dae4]">
                {highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-500" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          {image ? (
            <div className="relative aspect-[4/3] animate-fade-up overflow-hidden rounded-[26px] bg-[#1a2330] shadow-[0_40px_90px_-40px_rgba(0,0,0,0.7)] ring-1 ring-white/15 [animation-delay:120ms]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload
                loading="eager"
                fetchPriority="high"
                quality={55}
                sizes="(min-width: 1024px) 384px, 100vw"
                className="object-cover"
              />
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
