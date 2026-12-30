import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  LineChart,
  Repeat2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Screened, verified tutors",
    description:
      "Qualification checks, subject demos and ID verification before a tutor is recommended to your family.",
  },
  {
    icon: CalendarCheck,
    title: "Flexible scheduling",
    description:
      "Morning, after-school or weekend slots — in your home or online, around your family's routine.",
  },
  {
    icon: LineChart,
    title: "Progress you can see",
    description:
      "Chapter tests, sample papers and regular feedback so you know whether tuition is working.",
  },
  {
    icon: Repeat2,
    title: "Free tutor replacement",
    description:
      "If the teaching style is not the right fit, we arrange another tutor at no additional cost.",
  },
];

export function WhyUs() {
  return (
    <section id="why-us" className="section-pad tone-cream">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-14">
          <div className="relative pb-10 sm:pb-12" data-reveal="left">
            <div className="relative aspect-[4/4.4] overflow-hidden rounded-[30px] bg-[#e7e0d3] shadow-[0_40px_90px_-46px_rgba(9,12,17,0.55)] sm:aspect-[4/4]">
              <Image
                src="/photos/home-tuition-session.avif"
                alt="A tutor explaining a concept to a school student during a home tuition session"
                fill
                quality={60}
                sizes="(min-width: 1024px) 480px, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute right-3 bottom-0 flex items-center gap-3 rounded-[20px] border-2 border-white bg-navy-950 px-4 py-3.5 text-white shadow-[0_24px_50px_-20px_rgba(9,12,17,0.7)] sm:right-5 sm:px-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gold-600 text-white">
                <BadgeCheck className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-extrabold tracking-[-0.02em]">
                  ID-verified tutors
                </span>
                <span className="block text-xs text-[#a8b2c1]">
                  23,000+ across Delhi NCR
                </span>
              </span>
            </div>
          </div>

          <div>
            <div data-reveal>
              <p className="eyebrow">
                <Sparkles className="ico" />
                Why RBM Tuition
              </p>
              <SectionHeading
                reveal={false}
                className="mt-0"
                title="A tuition service that actually follows up"
                description="Finding a tutor is easy. Finding one who understands your child's level, school and exam timeline is the hard part. That is the part we manage."
              />
            </div>

            <div className="reasons">
              {reasons.map(({ icon: Icon, title, description }, index) => (
                <div
                  key={title}
                  data-reveal="scale"
                  style={
                    { "--reveal-delay": `${index * 70}ms` } as CSSProperties
                  }
                  className="h-full"
                >
                  <div className="reason">
                    <span className="r-ico">
                      <Icon className="h-[19px] w-[19px]" />
                    </span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div
              data-reveal="fade"
              style={{ "--reveal-delay": "300ms" } as CSSProperties}
            >
              <Link href="/about" className="btn-navy mt-7">
                More about RBM
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
