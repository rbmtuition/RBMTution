import type { CSSProperties } from "react";
import {
  BadgeCheck,
  Copyright,
  GraduationCap,
  Landmark,
  MapPin,
  ShieldCheck,
  Users,
  Wallet,
} from "lucide-react";
import { CountUp } from "@/components/motion/CountUp";
import { siteConfig } from "@/data/site";

const proof = [
  {
    value: "23,000+",
    count: { value: 23000, suffix: "+" },
    label: "Registered tutors across Delhi NCR",
    icon: Users,
    tone: "sage",
  },
  {
    value: "6 cities",
    count: { value: 6, suffix: " cities", singularSuffix: " city" },
    label: "Delhi, Noida, Gurgaon, Ghaziabad, Faridabad & Greater Noida",
    icon: MapPin,
    tone: "lilac",
  },
  {
    value: "Nursery–XII",
    label: "All classes, boards and entrance exams covered",
    icon: GraduationCap,
    tone: "amber",
  },
  {
    value: "₹0",
    label: "Free demo class with a matched tutor",
    icon: Wallet,
    tone: "blue",
  },
];

const credIcons = [BadgeCheck, Landmark, Copyright];

export function TrustBar() {
  return (
    <>
      <section
        aria-label="RBM Tuition at a glance"
        className="proof relative bg-navy-950 text-white"
      >
        <div className="container-site">
          <div className="proof-grid">
            {proof.map(
              ({ value, count, label, icon: Icon, tone }, index) => (
                <div
                  key={label}
                  data-reveal="scale"
                  style={{ "--reveal-delay": `${index * 70}ms` } as CSSProperties}
                  className="h-full"
                >
                  <div className={`stat-card ${tone}`}>
                    <span className="stat-ico">
                      <Icon className="ico" />
                    </span>
                    <div className="stat-num">
                      {count ? (
                        <CountUp
                          value={count.value}
                          suffix={count.suffix}
                          singularSuffix={count.singularSuffix}
                        />
                      ) : (
                        value
                      )}
                    </div>
                    <div className="stat-lbl">{label}</div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <div className="cred">
        <div className="container-site cred-in" data-reveal="fade">
          {siteConfig.certifications.map((certification, index) => {
            const Icon = credIcons[index] ?? ShieldCheck;
            return (
              <div key={certification.label} className="cred-item">
                <Icon className="ico" />
                {certification.label} <span>{certification.detail}</span>
              </div>
            );
          })}
          <div className="cred-item">
            <ShieldCheck className="ico" />
            ID-Verified <span>Every tutor</span>
          </div>
        </div>
      </div>
    </>
  );
}
