"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EnquireLink } from "@/components/ui/EnquireLink";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from "lucide-react";
import { courses } from "@/data/courses";
import { cities, popularAreas } from "@/data/locations";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { subjects } from "@/data/subjects";
import { cn } from "@/lib/utils";

type MenuKey = "courses" | "services" | "locations" | "subjects";

const megaMenus: Record<
  MenuKey,
  {
    title: string;
    links: Array<{ label: string; href: string; hint?: string }>;
    allLabel: string;
    allHref: string;
  }
> = {
  courses: {
    title: "Courses",
    links: courses.map((course) => ({
      label: course.name,
      href: `/courses/${course.slug}`,
      hint: course.label,
    })),
    allLabel: "View all courses",
    allHref: "/courses",
  },
  services: {
    title: "Services",
    links: services.map((service) => ({
      label: service.name,
      href: `/services/${service.slug}`,
      hint: service.keyword,
    })),
    allLabel: "View all services",
    allHref: "/services",
  },
  locations: {
    title: "Locations",
    links: cities.map((city) => ({
      label: city.name,
      href: `/locations/${city.slug}`,
      hint: city.areas.length ? `${city.areas.length} areas` : "City-wide",
    })),
    allLabel: "View all locations",
    allHref: "/locations",
  },
  subjects: {
    title: "Subjects",
    links: subjects.map((subject) => ({
      label: subject.name,
      href: `/subjects/${subject.slug}`,
    })),
    allLabel: "View all subjects",
    allHref: "/subjects",
  },
};

const navOrder: Array<{ label: string; href: string; menu?: MenuKey }> = [
  { label: "Home", href: "/" },
  { label: "Courses", href: "/courses", menu: "courses" },
  { label: "Services", href: "/services", menu: "services" },
  { label: "Locations", href: "/locations", menu: "locations" },
  { label: "Subjects", href: "/subjects", menu: "subjects" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
  { label: "Join as Tutor", href: "/tutor-registration#tutor-application-form" },
];

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }

    function onScroll() {
      setScrolled(window.scrollY > 6);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const pathOf = (href: string) => href.split("#")[0];
  const isActive = (href: string) =>
    pathOf(href) === "/"
      ? pathname === "/"
      : pathname.startsWith(pathOf(href));
  const isCurrent = (href: string) => pathname === pathOf(href);

  return (
    <>
      <div className="relative z-50 bg-navy-900 text-[#c8d0dc]">
        <div className="container-site flex h-10 items-center justify-between gap-3 text-[11px] font-semibold">
          <p className="flex items-center gap-1.5 whitespace-nowrap text-[#dbe2ec]">
            <ShieldCheck className="h-3.5 w-3.5 text-gold-400" />
            <span className="hidden sm:inline">
              ISO 9001:2015 certified · 23,000+ verified tutors
            </span>
            <span className="sm:hidden">23,000+ verified tutors</span>
          </p>
          <div className="flex shrink-0 items-center gap-4">
            <span className="hidden items-center gap-1.5 whitespace-nowrap md:flex">
              <Clock className="h-3.5 w-3.5 text-gold-400" />
              {siteConfig.hours}
            </span>
            <a
              href={siteConfig.emailHref}
              className="hidden items-center gap-1.5 whitespace-nowrap transition hover:text-white sm:flex"
            >
              <Mail className="h-3.5 w-3.5 text-gold-400" />
              {siteConfig.email}
            </a>
            <a
              href={siteConfig.phoneHref}
              className="flex shrink-0 items-center gap-1.5 font-bold whitespace-nowrap text-gold-300 transition hover:text-white"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400" />
              {siteConfig.phone}
            </a>
          </div>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 border-b border-white/[0.06] bg-navy-950/90 backdrop-blur-xl transition-shadow duration-300",
          scrolled && "shadow-[0_24px_50px_-28px_rgba(0,0,0,0.85)]",
        )}
      >
        <div className="header-inner-drop container-site flex h-[4.6rem] items-center justify-between gap-3">
          <Link
            href="/"
            className="group flex flex-none items-center gap-2.5"
            aria-label="RBM Tuition home"
          >
            <Image
              src="/rbm-mark.svg"
              alt=""
              width={44}
              height={44}
              sizes="44px"
              className="h-11 w-11 shrink-0 object-contain"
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
                Delhi NCR · Home &amp; Online
              </span>
            </span>
          </Link>

          <div ref={navRef} className="hidden items-center gap-0.5 xl:flex">
            <nav aria-label="Primary" className="flex items-center gap-0.5">
              {navOrder.map((item) => {
                const active = isActive(item.href);

                if (!item.menu) {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-2 text-[13px] font-bold whitespace-nowrap transition",
                        active
                          ? "bg-gold-600 text-white"
                          : "text-[#c8d0dc] hover:bg-white/[0.07] hover:text-white",
                      )}
                      aria-current={pathname === pathOf(item.href) ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  );
                }

                const key = item.menu;
                const menu = megaMenus[key];
                const open = openMenu === key;

                return (
                  <div
                    key={key}
                    className="relative"
                    onMouseEnter={() => setOpenMenu(key)}
                    onMouseLeave={() => setOpenMenu(null)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                        setOpenMenu(null);
                      }
                    }}
                  >
                    <button
                      type="button"
                      className={cn(
                        "inline-flex items-center gap-1 rounded-full px-2.5 py-2 text-[13px] font-bold whitespace-nowrap transition",
                        open || active
                          ? "bg-gold-600 text-white"
                          : "text-[#c8d0dc] hover:bg-white/[0.07] hover:text-white",
                      )}
                      aria-expanded={open}
                      aria-controls={`mega-${key}`}
                      onClick={() => setOpenMenu(open ? null : key)}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform",
                          open && "rotate-180",
                        )}
                      />
                    </button>

                    <div
                      id={`mega-${key}`}
                      className={cn(
                        "absolute top-full left-1/2 z-50 origin-top -translate-x-1/2 pt-3 transition duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        open
                          ? "visible translate-y-0 scale-100 opacity-100"
                          : "invisible pointer-events-none -translate-y-1.5 scale-[0.98] opacity-0",
                      )}
                    >
                      <div className="w-[min(92vw,700px)] rounded-[22px] border border-navy-100 bg-white p-5 shadow-soft">
                        <div className="flex items-center justify-between border-b border-navy-100 pb-3">
                          <p className="text-[10px] font-extrabold tracking-[0.2em] text-gold-600 uppercase">
                            {menu.title}
                          </p>
                          <Link
                            href={menu.allHref}
                            onClick={() => setOpenMenu(null)}
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition",
                              pathname === menu.allHref
                                ? "bg-navy-950 text-white"
                                : "text-navy-800 hover:text-gold-600",
                            )}
                            aria-current={
                              pathname === menu.allHref ? "page" : undefined
                            }
                          >
                            {menu.allLabel}
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-1">
                          {menu.links.map((link) => (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => setOpenMenu(null)}
                              className={cn(
                                "group flex items-center justify-between gap-2 rounded-[10px] px-3 py-2 transition",
                                pathname === link.href
                                  ? "bg-gold-50 ring-1 ring-gold-300"
                                  : "hover:bg-cream",
                              )}
                              aria-current={
                                pathname === link.href ? "page" : undefined
                              }
                            >
                              <span
                                className={cn(
                                  "text-[13px] leading-snug",
                                  pathname === link.href
                                    ? "font-bold text-navy-950"
                                    : "font-semibold text-navy-900 group-hover:text-gold-700",
                                )}
                              >
                                {link.label}
                              </span>
                              {link.hint ? (
                                <span className="shrink-0 rounded-full bg-cream px-2 py-0.5 text-[9px] font-extrabold tracking-wide text-muted uppercase">
                                  {link.hint}
                                </span>
                              ) : null}
                            </Link>
                          ))}
                        </div>

                        {key === "locations" ? (
                          <div className="mt-3 border-t border-navy-100 pt-3">
                            <p className="text-[10px] font-extrabold tracking-[0.18em] text-muted uppercase">
                              Popular areas
                            </p>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {popularAreas.map((area) => (
                                <Link
                                  key={area.href}
                                  href={area.href}
                                  onClick={() => setOpenMenu(null)}
                                  className={cn(
                                    "rounded-full px-2.5 py-1 text-[11px] font-semibold transition",
                                    pathname === area.href
                                      ? "bg-navy-950 text-white"
                                      : "bg-cream text-navy-800 hover:bg-gold-100",
                                  )}
                                  aria-current={
                                    pathname === area.href ? "page" : undefined
                                  }
                                >
                                  {area.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2 lg:gap-2.5">
            <div className="hidden items-center gap-2 lg:flex">
              <a
                href={siteConfig.phoneHref}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.04] text-gold-300 transition hover:border-gold-400/70 hover:bg-gold-600 hover:text-white"
                title={`Call ${siteConfig.phone}`}
                aria-label={`Call ${siteConfig.phone}`}
              >
                <Phone className="h-4 w-4" />
              </a>
              <EnquireLink
                href="/#enquire"
                className="btn-gold px-4 py-2.5 text-[13px]"
              >
                Book Free Demo
              </EnquireLink>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] border border-white/[0.12] bg-white/[0.05] text-white transition hover:bg-white/[0.09] lg:h-10 lg:w-10 xl:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen ? (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-black/65 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute top-0 right-0 flex h-full w-[88%] max-w-sm flex-col bg-navy-900 text-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <Link
                href="/"
                className="flex items-center gap-2.5"
                onClick={() => setMobileOpen(false)}
              >
                <Image
                  src="/rbm-mark.svg"
                  alt=""
                  width={40}
                  height={40}
                  sizes="40px"
                  className="h-10 w-10 shrink-0 object-contain"
                />
                <span className="text-[1.2rem] font-extrabold tracking-[-0.035em] text-white">
                  RBM{" "}
                  <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 bg-clip-text text-transparent">
                    Tuition
                  </span>
                  <sup className="ml-0.5 align-super text-[0.42em] font-extrabold tracking-normal text-gold-300/85">
                    ™
                  </sup>
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[13px] border border-white/10 bg-white/[0.05] text-white"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-3">
              <nav aria-label="Mobile primary">
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block rounded-[14px] px-3 py-3 text-[15px] font-bold transition",
                    pathname === "/"
                      ? "bg-gold-600 text-white"
                      : "text-white hover:bg-white/[0.06]",
                  )}
                  aria-current={pathname === "/" ? "page" : undefined}
                >
                  Home
                </Link>

                {(
                  ["courses", "services", "locations", "subjects"] as MenuKey[]
                ).map((key) => {
                  const menu = megaMenus[key];
                  const parentActive = isActive(menu.allHref);
                  const parentCurrent = isCurrent(menu.allHref);
                  return (
                    <details
                      key={key}
                      open={parentActive}
                      className="group border-b border-white/[0.06]"
                    >
                      <summary
                        aria-current={
                          parentCurrent
                            ? "page"
                            : parentActive
                              ? "location"
                              : undefined
                        }
                        className={cn(
                          "flex cursor-pointer list-none items-center justify-between rounded-[14px] px-3 py-3 text-[15px] font-bold [&::-webkit-details-marker]:hidden",
                          parentActive
                            ? "bg-white/[0.06] text-white"
                            : "text-white hover:bg-white/[0.04]",
                        )}
                      >
                        {menu.title}
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition group-open:rotate-180",
                            parentActive ? "text-gold-400" : "text-[#8b95a5]",
                          )}
                        />
                      </summary>
                      <div className="grid grid-cols-2 gap-1 px-1 pb-3">
                        {menu.links.map((link) => {
                          const selected = isCurrent(link.href);
                          return (
                            <Link
                              key={link.href}
                              href={link.href}
                              onClick={() => setMobileOpen(false)}
                              className={cn(
                                "rounded-[10px] px-2.5 py-2 text-[12px] leading-snug transition",
                                selected
                                  ? "bg-gold-600 font-bold text-white"
                                  : "bg-white/[0.05] font-semibold text-[#dbe2ec] hover:bg-white/[0.1]",
                              )}
                              aria-current={selected ? "page" : undefined}
                            >
                              {link.label}
                            </Link>
                          );
                        })}
                      </div>
                      <Link
                        href={menu.allHref}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "mb-3 ml-1 inline-flex items-center gap-1 text-[12px] font-bold",
                          parentCurrent
                            ? "rounded-full bg-gold-600 px-2.5 py-1 text-white"
                            : "text-gold-400",
                        )}
                        aria-current={parentCurrent ? "page" : undefined}
                      >
                        {menu.allLabel}
                        <ArrowRight className="h-3 w-3" />
                      </Link>
                    </details>
                  );
                })}

                {[
                  { label: "About", href: "/about" },
                  { label: "Blog", href: "/blog" },
                  { label: "Contact", href: "/contact" },
                  { label: "Join as Tutor", href: "/tutor-registration#tutor-application-form" },
                ].map((item) => {
                  const current = isCurrent(item.href);
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block rounded-[14px] px-3 py-3 text-[15px] font-bold transition",
                        current
                          ? "bg-gold-600 text-white"
                          : active
                            ? "bg-white/[0.06] text-gold-300"
                            : "text-white hover:bg-white/[0.06]",
                      )}
                      aria-current={
                        current ? "page" : active ? "location" : undefined
                      }
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-2 border-t border-white/10 px-5 py-4">
              <EnquireLink
                href="/#enquire"
                onNavigate={() => setMobileOpen(false)}
                className="btn-gold w-full"
              >
                Book Free Demo
              </EnquireLink>
              <div className="grid grid-cols-2 gap-2">
                <a href={siteConfig.phoneHref} className="btn-ghost-light">
                  <Phone className="h-4 w-4" />
                  Call
                </a>
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-light"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </div>
              <p className="pt-1 text-center text-[11px] font-semibold text-[#909bab]">
                {siteConfig.hours}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
