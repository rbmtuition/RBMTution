"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Calendar, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { siteConfig } from "@/data/site";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { cn } from "@/lib/utils";

export function StickyMobileBar() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [formInView, setFormInView] = useState(false);
  const visible = pastHero && !formInView;
  const isContactPage = pathname === "/contact";
  const isTutorPage = pathname === "/tutor-registration";
  const PrimaryIcon = isContactPage || isTutorPage ? Send : Calendar;
  const primaryHref = isTutorPage
    ? "#tutor-application-form"
    : isContactPage
      ? "#contact-form"
      : "/#enquire";
  const primaryLabel = isTutorPage
    ? "Apply"
    : isContactPage
      ? "Enquire"
      : "Book demo";

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setPastHero(window.scrollY > 420);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    setFormInView(false);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        "#enquire, #contact-form, #tutor-application-form",
      ),
    );

    let observer: IntersectionObserver | undefined;
    const visibleTargets = new Set<Element>();

    if (targets.length && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) visibleTargets.add(entry.target);
            else visibleTargets.delete(entry.target);
          }
          setFormInView(visibleTargets.size > 0);
        },
        { threshold: 0.2, rootMargin: "0px 0px -18% 0px" },
      );
      targets.forEach((target) => observer?.observe(target));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <nav
      aria-label="Quick contact"
      aria-hidden={!visible}
      inert={!visible}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-navy-950/95 px-2.5 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden",
        visible
          ? "translate-y-0 shadow-[0_-18px_40px_-24px_rgba(0,0,0,0.75)]"
          : "pointer-events-none translate-y-full",
      )}
    >
      <div className="mx-auto grid max-w-md grid-cols-[1fr_1fr_1.2fr] gap-2">
        <a
          href={isTutorPage ? siteConfig.tutorPhoneHref : siteConfig.phoneHref}
          className="flex h-11 items-center justify-center gap-1.5 rounded-[14px] border border-white/10 bg-white/[0.07] text-[13px] font-extrabold text-white transition active:scale-[0.97]"
        >
          <Phone className="h-4 w-4" />
          Call
        </a>
        {isTutorPage ? (
          <a
            href={`${siteConfig.emailHref}?subject=Tutor%20application`}
            className="flex h-11 items-center justify-center gap-1.5 rounded-[14px] border border-white/10 bg-white/[0.07] text-[13px] font-extrabold text-white transition active:scale-[0.97]"
          >
            <Mail className="h-4 w-4" />
            Email
          </a>
        ) : (
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center justify-center gap-1.5 rounded-[14px] border border-white/10 bg-white/[0.07] text-[13px] font-extrabold text-white transition active:scale-[0.97]"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp
          </a>
        )}
        <EnquireLink
          href={primaryHref}
          className="flex h-11 items-center justify-center gap-1.5 rounded-[14px] bg-gold-600 text-[13px] font-extrabold text-white transition active:scale-[0.97]"
        >
          <PrimaryIcon className="h-4 w-4" />
          {primaryLabel}
        </EnquireLink>
      </div>
    </nav>
  );
}
