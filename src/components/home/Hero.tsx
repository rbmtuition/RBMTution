import { ArrowRight, CheckCircle2, GraduationCap, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { HeroStudyScene } from "@/components/illustrations/HeroStudyScene";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { siteConfig } from "@/data/site";

const highlights = [
  "Free demo class",
  "Verified, background-checked tutors",
  "All boards & subjects",
  "Free tutor replacement",
];

export function Hero() {
  return (
    <section className="hero-surface relative overflow-hidden text-white">
      <div className="container-site relative z-10 grid gap-10 py-9 sm:gap-12 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-14 lg:py-[68px]">
        <div>
          <p className="hero-badge animate-fade-up [animation-delay:60ms]">
            <GraduationCap className="ico" />
            Trusted home tuition in Delhi NCR
          </p>

          <h1 className="animate-fade-up mt-5 text-[2.45rem] leading-[1.02] font-extrabold tracking-[-0.045em] text-white [animation-delay:140ms] sm:text-5xl xl:text-[4.1rem]">
            Home tuition in{" "}
            <span className="text-gold-500">Delhi NCR.</span>
            <br />
            Built around{" "}
            <span className="relative inline-block whitespace-nowrap">
              your child.
              <svg
                className="absolute -bottom-[0.14em] left-0 h-[0.22em] w-full overflow-visible text-gold-500"
                viewBox="0 0 220 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  className="hero-underline-draw"
                  d="M3 8 C 40 2, 80 10, 120 5 S 190 2, 217 7"
                  pathLength={1}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="animate-fade-up mt-5 max-w-[540px] text-[17px] leading-[1.65] text-[#b8c1cf] [animation-delay:230ms]">
            Verified home and online tutors for Nursery to Class 12 — CBSE,
            ICSE, IB and NIOS — plus JEE, NEET and CUET preparation.
            Personalised teaching, flexible timings and a free demo class.
          </p>

          <div className="animate-fade-up mt-7 flex flex-wrap gap-3 [animation-delay:310ms]">
            <EnquireLink href="#enquire" className="btn-gold">
              Book a free demo
              <ArrowRight className="h-4 w-4" />
            </EnquireLink>
            <a href={siteConfig.phoneHref} className="btn-ghost-light">
              <Phone className="h-4 w-4" />
              {siteConfig.phone}
            </a>
          </div>

          <ul className="animate-fade-up mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-semibold text-[#d3dae4] [animation-delay:390ms]">
            {highlights.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-gold-500" />
                {item}
              </li>
            ))}
          </ul>

          <div className="animate-fade-up mt-8 hidden max-w-[540px] lg:block [animation-delay:470ms]">
            <HeroStudyScene className="h-auto w-full" />
          </div>
        </div>

        <div
          id="enquire"
          className="animate-fade-up scroll-mt-28 [animation-delay:180ms]"
        >
          <EnquiryForm
            variant="compact"
            source="Home hero"
            headerPhoto={{
              src: "/photos/hero-home-tuition.avif",
              alt: "A tutor guiding a student through notes at a home study table",
            }}
          />
        </div>
      </div>
    </section>
  );
}
