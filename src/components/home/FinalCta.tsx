import type { CSSProperties } from "react";
import { ArrowRight, Phone, Sparkles } from "lucide-react";
import { EnquireLink } from "@/components/ui/EnquireLink";
import { siteConfig } from "@/data/site";

type FinalCtaProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
};

export function FinalCta({
  eyebrow = "Start today",
  title = "Ready to find the right tutor?",
  description = "Book a free demo class at home or online. Share the class, subject and locality — we call back within 30 minutes with a matched tutor.",
  primaryLabel = "Book a free demo",
}: FinalCtaProps = {}) {
  return (
    <section className="final">
      <div className="container-site">
        <p className="hero-badge" data-reveal="fade">
          <Sparkles className="ico" />
          {eyebrow}
        </p>
        <h2
          data-reveal
          style={{ "--reveal-delay": "70ms" } as CSSProperties}
        >
          {title}
        </h2>
        <p
          className="final-copy"
          data-reveal
          style={{ "--reveal-delay": "140ms" } as CSSProperties}
        >
          {description}
        </p>
        <div
          className="btn-row"
          data-reveal="fade"
          style={{ "--reveal-delay": "210ms" } as CSSProperties}
        >
          <EnquireLink href="/#enquire" className="btn-gold">
            {primaryLabel}
            <ArrowRight className="h-4 w-4" />
          </EnquireLink>
          <a href={siteConfig.phoneHref} className="btn-ghost-light">
            <Phone className="h-4 w-4" />
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
