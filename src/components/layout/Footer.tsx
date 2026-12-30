import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/ui/SocialIcons";
import { courses } from "@/data/courses";
import { cities, popularAreas } from "@/data/locations";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { subjects } from "@/data/subjects";

const socialLinks = [
  { label: "Instagram", href: siteConfig.socials.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: siteConfig.socials.facebook, Icon: FacebookIcon },
  { label: "YouTube", href: siteConfig.socials.youtube, Icon: YouTubeIcon },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, Icon: LinkedInIcon },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-navy-950 text-[#b3bccb]">
      <div className="container-site relative py-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr_0.65fr_1.05fr]">
          <div>
            <Link href="/" className="group inline-flex items-center gap-2.5" aria-label="RBM Tuition home">
              <Image
                src="/rbm-mark.svg"
                alt=""
                width={44}
                height={44}
                sizes="44px"
                className="h-11 w-11 shrink-0 object-contain drop-shadow-[0_0_16px_rgba(154,194,255,0.3)] transition duration-200 group-hover:drop-shadow-[0_0_20px_rgba(154,194,255,0.5)]"
              />
              <span className="flex flex-col leading-none">
                <span className="block text-[1.2rem] font-extrabold tracking-[-0.035em] text-white">
                  RBM{" "}
                  <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 bg-clip-text text-transparent">
                    Tuition
                  </span>
                  <sup className="ml-0.5 align-super text-[0.42em] font-extrabold tracking-normal text-gold-300/85">
                    ™
                  </sup>
                </span>
                <span className="mt-1.5 block text-[8.5px] font-bold tracking-[0.13em] whitespace-nowrap text-[#8f9bad] uppercase">
                  Right teacher. Bright future.
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#98a2b2]">
              Verified home and online tutors for Nursery to Class 12 across
              Delhi, Noida, Greater Noida, Gurgaon, Ghaziabad and Faridabad.
              Personalised teaching, free demo class and transparent fees.
            </p>

            <div className="mt-5 flex items-center gap-2">
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`RBM Tuition on ${label}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#dbe2ec] transition hover:border-white/30 hover:bg-white/[0.08]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>

            <div className="mt-6 space-y-1.5 text-[11px] font-semibold text-[#909bab]">
              {siteConfig.certifications.map((item) => (
                <p key={item.label}>
                  <span className="text-gold-400">{item.label}</span> ·{" "}
                  {item.detail}
                </p>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-extrabold tracking-[0.14em] text-gold-500 uppercase">
              Courses
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              {courses.slice(0, 6).map((course) => (
                <li key={course.slug}>
                  <Link
                    href={`/courses/${course.slug}`}
                    className="block py-1 text-[#b3bccb] transition hover:text-white"
                  >
                    {course.shortName}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/courses"
                  className="inline-flex items-center gap-1 font-extrabold text-gold-400 transition hover:text-gold-300"
                >
                  All courses
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold tracking-[0.14em] text-gold-500 uppercase">
              Services
            </h3>
            <ul className="mt-4 space-y-1 text-sm">
              {services.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="block py-1 text-[#b3bccb] transition hover:text-white"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/subjects"
                  className="inline-flex items-center gap-1 font-extrabold text-gold-400 transition hover:text-gold-300"
                >
                  All subjects
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-extrabold tracking-[0.14em] text-gold-500 uppercase">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-[13.5px]">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="flex items-start gap-2.5 text-[#b3bccb] transition hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  {siteConfig.phone}
                  <span className="sr-only">Student enquiries</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.emailHref}
                  className="flex items-start gap-2.5 text-[#b3bccb] transition hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                <span>{siteConfig.address.full}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                {siteConfig.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/[0.06] pt-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div>
              <h3 className="text-xs font-extrabold tracking-[0.14em] text-gold-500 uppercase">
                Popular locations
              </h3>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[13px]">
                {popularAreas.map((area) => (
                  <Link
                    key={area.href}
                    href={area.href}
                    className="text-[#b3bccb] transition hover:text-white"
                  >
                    {area.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-xs font-extrabold tracking-[0.14em] text-gold-500 uppercase">
                Cities
              </h3>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-[13px]">
                {cities.map((city) => (
                  <Link
                    key={city.slug}
                    href={`/locations/${city.slug}`}
                    className="text-[#b3bccb] transition hover:text-white"
                  >
                    {city.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-[13px]">
            {subjects.slice(0, 8).map((subject) => (
              <Link
                key={subject.slug}
                href={`/subjects/${subject.slug}`}
                className="text-[#909bab] transition hover:text-gold-300"
              >
                {subject.name} tuition
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#7f8a9a] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="transition hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms &amp; Conditions
            </Link>
            <Link
              href="/tutor-registration#tutor-application-form"
              className="transition hover:text-white"
            >
              Apply as a tutor
            </Link>
            <a
              href={siteConfig.webSolutionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-teal-300 transition hover:text-teal-200"
            >
              RBM Digital Solution
            </a>
            <Link href="/payment" className="transition hover:text-white">
              Pay Fees
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
