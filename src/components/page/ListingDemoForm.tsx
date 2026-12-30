import {
  CheckCircle2,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { siteConfig } from "@/data/site";

export function ListingDemoForm({
  source,
  description,
  prep,
}: {
  source: string;
  description: string;
  prep: string[];
}) {
  return (
    <section className="listing-demo">
      <div className="container-site">
        <div className="listing-demo-grid">
          <div className="listing-demo-copy" data-reveal="fade">
            <p className="hero-badge">
              <Sparkles className="ico" aria-hidden="true" />
              Free demo class
            </p>
            <h2>Find the right tutor for your child</h2>
            <p className="listing-demo-desc">{description}</p>

            <div className="listing-demo-prep">
              <span className="listing-demo-prep-label">Have this handy</span>
              <ul>
                {prep.map((item) => (
                  <li key={item}>
                    <CheckCircle2 className="ico" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="listing-demo-contact">
              <a href={siteConfig.phoneHref} className="btn-ghost-light">
                <Phone className="h-4 w-4" />
                {siteConfig.phone}
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="listing-demo-wa"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp us
              </a>
            </div>
          </div>

          <div className="listing-demo-form" data-reveal="fade">
            <EnquiryForm
              variant="compact"
              source={source}
              headerOwl
              successArt="plane"
              eyebrow="Request a free demo"
              title="Tell us what your child needs"
              description="Share a few details and our team will call you back within 30 minutes to arrange a free demo at home or online."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
