import type { CSSProperties } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  MessageCircle,
} from "lucide-react";
import { siteConfig } from "@/data/site";

const perks = [
  "Home & online assignments across Delhi NCR",
  "Classes Nursery to XII, all boards and subjects",
  "Applications reviewed within 24–48 hours",
  "Dedicated tutor helpline for every teacher",
];

export function TutorBand() {
  return (
    <section className="section-lean tone-cream">
      <div className="container-site">
        <div className="tutor-band">
          <div data-reveal>
            <p className="eyebrow">
              <GraduationCap className="ico" />
              For teachers
            </p>
            <h2>Are you a teacher?</h2>
            <p>
              Join our tutor network for home and online tuition assignments
              across Delhi NCR. Share your subjects, classes and preferred
              localities — our team reviews applications within 24–48 hours.
            </p>
            <div className="btn-row">
              <Link
                href="/tutor-registration#tutor-application-form"
                className="btn-gold"
              >
                Apply as a tutor
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-light"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp us
              </a>
            </div>
          </div>

          <ul
            className="tutor-perks"
            data-reveal="right"
            style={{ "--reveal-delay": "100ms" } as CSSProperties}
          >
            {perks.map((perk) => (
              <li key={perk}>
                <CheckCircle2 className="ico" />
                {perk}
              </li>
            ))}
          </ul>
        </div>

        <p
          className="mt-4 px-1 text-xs font-semibold text-muted sm:text-[13px]"
          data-reveal="fade"
        >
          Teachers only, please apply here. Tutor helpline:{" "}
          <a
            href={siteConfig.tutorPhoneHref}
            className="font-extrabold text-gold-600 hover:text-gold-700"
          >
            {siteConfig.tutorPhone}
          </a>
        </p>
      </div>
    </section>
  );
}
