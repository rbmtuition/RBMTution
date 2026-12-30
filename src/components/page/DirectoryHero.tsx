import type { ReactNode } from "react";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Phone } from "lucide-react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { siteConfig } from "@/data/site";

type HeroChip = {
  icon: LucideIcon;
  label: string;
};

type HeroTag = {
  icon: LucideIcon;
  label: string;
};

type HeroStat = {
  value: ReactNode;
  label: string;
};

type HeroCta = {
  href: string;
  label: string;
};

type HeroSecondaryCta = HeroCta & {
  icon?: LucideIcon;
};

type DirectoryHeroProps = {
  breadcrumbs: Crumb[];
  chips: HeroChip[];
  title: ReactNode;
  description: string;
  image: {
    src: string;
    alt: string;
  };
  topTag: HeroTag;
  bottomTag: HeroTag;
  stats: HeroStat[];
  primaryCta?: HeroCta;
  secondaryCta?: HeroSecondaryCta;
};

export function DirectoryHero({
  breadcrumbs,
  chips,
  title,
  description,
  image,
  topTag,
  bottomTag,
  stats,
  primaryCta,
  secondaryCta,
}: DirectoryHeroProps) {
  const TopTagIcon = topTag.icon;
  const BottomTagIcon = bottomTag.icon;
  const SecondaryCtaIcon = secondaryCta?.icon ?? Phone;

  return (
    <header className="hero-surface relative overflow-hidden text-white">
      <div className="container-site relative z-10 py-9 sm:py-12 lg:py-14">
        <Breadcrumbs items={breadcrumbs} />

        <div className="course-hero-grid">
          <div className="animate-fade-up">
            <div className="course-chips">
              {chips.map(({ icon: Icon, label }) => (
                <span key={label}>
                  <Icon className="ico" />
                  {label}
                </span>
              ))}
            </div>

            <h1 className="mt-5 text-[2.35rem] leading-[1.03] font-extrabold tracking-[-0.045em] text-white sm:text-5xl xl:text-[3.55rem]">
              {title}
            </h1>

            <p className="mt-5 max-w-[580px] text-[16.5px] leading-[1.65] text-[#b8c1cf]">
              {description}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <EnquireLink
                href={primaryCta?.href ?? "/#enquire"}
                className="btn-gold"
              >
                {primaryCta?.label ?? "Book a free demo"}
                <ArrowRight className="h-4 w-4" />
              </EnquireLink>
              <a
                href={secondaryCta?.href ?? siteConfig.phoneHref}
                className="btn-ghost-light"
              >
                <SecondaryCtaIcon className="h-4 w-4" />
                {secondaryCta?.label ?? siteConfig.phone}
              </a>
            </div>
          </div>

          <div className="course-visual animate-fade-up [animation-delay:120ms]">
            <span className="photo-tag tag-tl">
              <TopTagIcon className="ico" />
              {topTag.label}
            </span>
            <span className="photo-tag tag-br">
              <BottomTagIcon className="ico" />
              {bottomTag.label}
            </span>
            <div className="course-photo">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                preload
                loading="eager"
                fetchPriority="high"
                quality={60}
                sizes="(min-width: 960px) 480px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <div className="course-stats">
          {stats.map((stat) => (
            <div key={stat.label} className="course-stat">
              <b>{stat.value}</b>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
