import type { CSSProperties } from "react";
import { Phone } from "lucide-react";
import type { Faq } from "@/data/faqs";
import { FaqList } from "@/components/ui/FaqList";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

type FaqSectionProps = {
  items: Faq[];
  eyebrow?: string;
  title?: string;
  description?: string;
  id?: string;
  className?: string;
  helpTitle?: string;
  helpPhone?: string;
  helpPhoneHref?: string;
};

export function FaqSection({
  items,
  eyebrow = "FAQs",
  title = "Questions parents ask before starting",
  description = "Still unsure about something? Call us and speak to a real person — no call centre scripts.",
  id,
  className,
  helpTitle = "Talk to a real person",
  helpPhone = siteConfig.phone,
  helpPhoneHref = siteConfig.phoneHref,
}: FaqSectionProps) {
  return (
    <section id={id} className={className ?? "section-pad tone-cream"}>
      <div className="container-site">
        <div className="faq-grid">
          <div className="faq-aside">
            <SectionHeading
              eyebrow={eyebrow}
              title={title}
              description={description}
            />
            <div
              className="faq-help"
              data-reveal="fade"
              style={{ "--reveal-delay": "120ms" } as CSSProperties}
            >
              <span className="ph-ico">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <strong>{helpTitle}</strong>
                <a href={helpPhoneHref}>{helpPhone}</a>
              </div>
            </div>
          </div>
          <FaqList items={items} />
        </div>
      </div>
    </section>
  );
}
