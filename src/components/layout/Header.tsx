"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EnquireLink } from "@/components/ui/EnquireLink";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  ChevronDown,
  Clock,
  GraduationCap,
  Home,
  Library,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Newspaper,
  Phone,
  ShieldCheck,
  Users,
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

const mobileSectionOrder: MenuKey[] = [
  "courses",
  "services",
  "locations",
  "subjects",
];

const mobileSectionIcons: Record<MenuKey, typeof Home> = {
  courses: GraduationCap,
  services: BookOpen,
  locations: MapPin,
  subjects: Library,
};

const mobileDirectIcons: Record<string, typeof Home> = {
  "/": Home,
  "/about": Users,
  "/blog": Newspaper,
  "/contact": Mail,
  "/tutor-registration#tutor-application-form": Briefcase,
};

const mobileMoreLinks = navOrder.filter(
  (item) => item.href !== "/" && !item.menu,
);

function mobileRowClass(state: "current" | "active" | "idle") {
  return cn(
    "group flex min-h-[46px] items-center gap-3 rounded-[14px] px-3 py-2 text-[15px] font-bold transition-colors duration-200",
    state === "current"
      ? "bg-gold-600 text-white shadow-[0_10px_24px_-14px_rgba(47,116,232,0.95)]"
      : state === "active"
        ? "bg-white/[0.07] text-white"
        : "text-[#dbe2ec] hover:bg-white/[0.06] hover:text-white",
  );
}

function mobileIconClass(state: "current" | "active" | "idle") {
  return cn(
    "flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] border transition-colors duration-200",
    state === "current"
      ? "border-white/25 bg-white/15 text-white"
      : state === "active"
        ? "border-gold-400/30 bg-gold-500/15 text-gold-300"
        : "border-white/[0.07] bg-white/[0.04] text-[#9fb0c7] group-hover:border-white/15 group-hover:text-white",
  );
}

export function Header() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSection, setOpenSection] = useState<MenuKey | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  const restoreMobileFocusRef = useRef(true);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenMenu(null);
      }
    }

    function onScroll() {
      setScrolled(window.scrollY > 6);
    }

    const desktopQuery = window.matchMedia("(min-width: 1280px)");

    function onDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) {
        restoreMobileFocusRef.current = false;
        setOpenMenu(null);
        setMobileOpen(false);
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    desktopQuery.addEventListener("change", onDesktopChange);
    onScroll();

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll);
      desktopQuery.removeEventListener("change", onDesktopChange);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const panel = mobilePanelRef.current;
    const trigger = mobileTriggerRef.current;
    const focusCloseButton = () => {
      mobileCloseRef.current?.focus({ preventScroll: true });
    };
    focusCloseButton();
    const focusFrame = window.requestAnimationFrame(focusCloseButton);
    const focusTimer = window.setTimeout(focusCloseButton, 60);

    function getFocusable() {
      if (!panel) return [];
      return Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter(
        (element) =>
          !element.closest("[inert]") && element.getClientRects().length > 0,
      );
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        restoreMobileFocusRef.current = true;
        setMobileOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) {
        event.preventDefault();
        return;
      }

      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || !panel?.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !panel?.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      if (restoreMobileFocusRef.current) {
        trigger?.focus({ preventScroll: true });
      }
    };
  }, [mobileOpen]);

  const pathOf = (href: string) => href.split("#")[0];
  const isActive = (href: string) =>
    pathOf(href) === "/"
      ? pathname === "/"
      : pathname.startsWith(pathOf(href));
  const isCurrent = (href: string) => pathname === pathOf(href);
  const homeCurrent = isCurrent("/");

  const openMobileMenu = () => {
    setOpenSection(
      mobileSectionOrder.find((key) => isActive(megaMenus[key].allHref)) ??
        null,
    );
    restoreMobileFocusRef.current = true;
    setMobileOpen(true);
  };

  const closeMobileMenu = (restoreFocus = true) => {
    restoreMobileFocusRef.current = restoreFocus;
    setMobileOpen(false);
  };

  const handleMobileNavigate = () => {
    restoreMobileFocusRef.current = false;
    setMobileOpen(false);
  };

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
              ref={mobileTriggerRef}
              type="button"
              onClick={openMobileMenu}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[13px] border border-white/[0.12] bg-white/[0.05] text-white transition hover:bg-white/[0.09] focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 focus-visible:outline-none active:scale-95 lg:h-10 lg:w-10 xl:hidden"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-expanded={mobileOpen}
              aria-controls="mobile-site-menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={cn(
          "mobile-nav-shell fixed inset-0 z-[60] xl:hidden",
          mobileOpen && "is-open",
        )}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => closeMobileMenu(true)}
          className="mobile-nav-backdrop absolute inset-0 cursor-default bg-navy-950/70 backdrop-blur-[5px]"
        />
        <div
          ref={mobilePanelRef}
          id="mobile-site-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          inert={!mobileOpen}
          className="mobile-nav-panel absolute top-0 right-0 flex h-full w-[min(90vw,25rem)] flex-col overflow-hidden border-l border-white/[0.08] text-white shadow-[-30px_0_70px_-24px_rgba(0,0,0,0.85)]"
        >
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-white/[0.08] px-4 py-4 sm:px-5">
            <Link
              href="/"
              onClick={handleMobileNavigate}
              className="group flex min-w-0 items-center gap-2.5 rounded-xl"
            >
              <Image
                src="/rbm-mark.svg"
                alt=""
                width={40}
                height={40}
                sizes="40px"
                className="h-10 w-10 shrink-0 object-contain"
              />
              <span className="flex min-w-0 flex-col leading-none">
                <span className="block text-[1.2rem] font-extrabold tracking-[-0.035em] text-white">
                  RBM{" "}
                  <span className="bg-gradient-to-r from-gold-300 via-gold-400 to-gold-500 bg-clip-text text-transparent">
                    Tuition
                  </span>
                  <sup className="ml-0.5 align-super text-[0.42em] font-extrabold tracking-normal text-gold-300/85">
                    ™
                  </sup>
                </span>
                <span className="mt-1.5 block truncate text-[8.5px] font-bold tracking-[0.13em] text-[#8f9bad] uppercase">
                  Delhi NCR · Home &amp; Online
                </span>
              </span>
            </Link>
            <button
              ref={mobileCloseRef}
              type="button"
              onClick={() => closeMobileMenu(true)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-white/[0.12] bg-white/[0.06] text-white transition hover:border-white/25 hover:bg-white/[0.12] active:scale-95"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
            <nav aria-label="Mobile primary">
              <p className="px-3 text-[10px] font-extrabold tracking-[0.2em] text-[#7f8b9e] uppercase">
                Explore
              </p>
              <div className="mt-2 space-y-0.5">
                <Link
                  href="/"
                  onClick={handleMobileNavigate}
                  className={mobileRowClass(homeCurrent ? "current" : "idle")}
                  aria-current={homeCurrent ? "page" : undefined}
                >
                  <span
                    className={mobileIconClass(homeCurrent ? "current" : "idle")}
                  >
                    <Home className="h-[17px] w-[17px]" aria-hidden="true" />
                  </span>
                  <span className="flex-1">Home</span>
                  {homeCurrent ? (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-white"
                      aria-hidden="true"
                    />
                  ) : null}
                </Link>

                {mobileSectionOrder.map((key) => {
                  const menu = megaMenus[key];
                  const Icon = mobileSectionIcons[key];
                  const parentActive = isActive(menu.allHref);
                  const parentCurrent = isCurrent(menu.allHref);
                  const expanded = openSection === key;
                  const rowState =
                    parentActive || expanded ? "active" : "idle";

                  return (
                    <div key={key}>
                      <button
                        type="button"
                        onClick={() => setOpenSection(expanded ? null : key)}
                        aria-expanded={expanded}
                        aria-controls={`mobile-menu-${key}`}
                        className={cn(mobileRowClass(rowState), "w-full text-left")}
                      >
                        <span className={mobileIconClass(rowState)}>
                          <Icon
                            className="h-[17px] w-[17px]"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="flex-1">{menu.title}</span>
                        <span
                          className={cn(
                            "rounded-full border px-2 py-0.5 text-[10px] font-bold tabular-nums",
                            rowState === "active"
                              ? "border-gold-400/25 bg-gold-500/15 text-gold-200"
                              : "border-white/[0.07] bg-white/[0.04] text-[#7f8b9e]",
                          )}
                          aria-hidden="true"
                        >
                          {menu.links.length}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 transition-transform duration-300",
                            expanded
                              ? "rotate-180 text-gold-300"
                              : "text-[#8591a3]",
                          )}
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        id={`mobile-menu-${key}`}
                        aria-hidden={!expanded}
                        className={cn(
                          "mobile-nav-collapse",
                          expanded && "is-expanded",
                        )}
                      >
                        <div inert={!expanded}>
                          <div className="grid grid-cols-2 gap-1.5 px-1.5 pt-1 pb-1.5">
                            {menu.links.map((link) => {
                              const selected = isCurrent(link.href);
                              return (
                                <Link
                                  key={link.href}
                                  href={link.href}
                                  onClick={handleMobileNavigate}
                                  aria-current={selected ? "page" : undefined}
                                  className={cn(
                                    "flex min-h-[46px] items-center rounded-[12px] border px-3 py-2.5 text-[12.5px] leading-snug font-semibold transition-colors duration-200",
                                    selected
                                      ? "border-gold-500 bg-gold-600 font-bold text-white shadow-[0_10px_22px_-14px_rgba(116,168,255,0.95)]"
                                      : "border-white/[0.05] bg-white/[0.045] text-[#d3dbe6] hover:border-white/[0.12] hover:bg-white/[0.09] hover:text-white",
                                  )}
                                >
                                  {link.label}
                                </Link>
                              );
                            })}
                          </div>
                          <div className="border-t border-white/[0.06] px-1.5 py-1.5">
                            <Link
                              href={menu.allHref}
                              onClick={handleMobileNavigate}
                              aria-current={
                                parentCurrent ? "page" : undefined
                              }
                              className={cn(
                                "group flex min-h-[44px] items-center justify-between gap-2 rounded-[12px] px-3 text-[12.5px] font-bold transition-colors duration-200",
                                parentCurrent
                                  ? "bg-white/[0.08] text-white"
                                  : "text-gold-300 hover:bg-white/[0.05] hover:text-white",
                              )}
                            >
                              {menu.allLabel}
                              <ArrowRight
                                className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 border-t border-white/[0.07] pt-3.5">
                <p className="px-3 text-[10px] font-extrabold tracking-[0.2em] text-[#7f8b9e] uppercase">
                  More from RBM
                </p>
                <div className="mt-2 space-y-0.5">
                  {mobileMoreLinks.map((item) => {
                    const current = isCurrent(item.href);
                    const active = isActive(item.href);
                    const state = current
                      ? "current"
                      : active
                        ? "active"
                        : "idle";
                    const Icon = mobileDirectIcons[item.href] ?? ArrowRight;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={handleMobileNavigate}
                        className={mobileRowClass(state)}
                        aria-current={
                          current ? "page" : active ? "location" : undefined
                        }
                      >
                        <span className={mobileIconClass(state)}>
                          <Icon
                            className="h-[17px] w-[17px]"
                            aria-hidden="true"
                          />
                        </span>
                        <span className="flex-1">{item.label}</span>
                        {current ? (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-white"
                            aria-hidden="true"
                          />
                        ) : null}
                      </Link>
                    );
                  })}
                </div>
              </div>

            </nav>
          </div>

          <div className="shrink-0 space-y-2.5 border-t border-white/[0.09] bg-navy-950/85 px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur sm:px-5">
            <EnquireLink
              href="/#enquire"
              onNavigate={handleMobileNavigate}
              className="btn-gold min-h-12 w-full text-[14px]"
            >
              Book Free Demo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </EnquireLink>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={siteConfig.phoneHref}
                onClick={handleMobileNavigate}
                className="btn-ghost-light min-h-11 px-4 py-2.5 text-[13px]"
                aria-label={`Call ${siteConfig.phone}`}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleMobileNavigate}
                className="btn-ghost-light min-h-11 px-4 py-2.5 text-[13px]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
            <p className="flex items-center justify-center gap-1.5 pt-0.5 text-center text-[11px] font-semibold text-[#8d99ab]">
              <Clock
                className="h-3.5 w-3.5 shrink-0 text-gold-400"
                aria-hidden="true"
              />
              {siteConfig.hours}
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
