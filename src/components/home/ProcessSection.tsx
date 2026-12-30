import type { CSSProperties } from "react";
import {
  BadgeCheck,
  CalendarCheck,
  LineChart,
  Repeat2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { StepArt } from "@/components/illustrations/StepArt";

const steps = [
  {
    title: "Share your requirement",
    description:
      "Tell us the class, subject, board and locality. We call back within 30 minutes, any time of day.",
  },
  {
    title: "Meet a matched tutor",
    description:
      "We shortlist a tutor for your syllabus and arrange a free demo class at your preferred time.",
  },
  {
    title: "Start a personal plan",
    description:
      "The tutor maps the syllabus, sets weekly targets and builds a schedule around school work.",
  },
  {
    title: "Track progress",
    description:
      "Regular tests and honest feedback keep you informed, with a free tutor replacement if needed.",
  },
];

const reasons = [
  {
    icon: ShieldCheck,
    title: "Screened, verified tutors",
    description:
      "Qualification checks, subject demos and ID verification before a tutor is recommended.",
  },
  {
    icon: CalendarCheck,
    title: "Flexible scheduling",
    description:
      "Morning, after-school or weekend slots — at home or online, around your routine.",
  },
  {
    icon: LineChart,
    title: "Progress you can see",
    description:
      "Chapter tests, sample papers and regular feedback so you know tuition is working.",
  },
  {
    icon: Repeat2,
    title: "Free tutor replacement",
    description:
      "If the teaching style is not the right fit, we arrange another tutor at no extra cost.",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="match section-lean">
      <div className="container-site relative">
        <div className="lean-head" data-reveal>
          <div>
            <p className="eyebrow">
              <Sparkles className="ico" />
              How it works
            </p>
            <h2>From enquiry to first class in 24–48 hours</h2>
          </div>
          <p className="lean-lede">
            A simple, human process — no endless forms and no payment before you
            meet the tutor.
          </p>
        </div>

        <ol className="lean-steps">
          {steps.map((step, index) => (
            <li
              key={step.title}
              data-reveal="scale"
              style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}
              className="h-full"
            >
              <div className="lean-step">
                <div className="lean-step-head">
                  <span className="num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <StepArt
                    step={(index + 1) as 1 | 2 | 3 | 4}
                    className="step-art"
                  />
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="lean-why">
          <p className="eyebrow" data-reveal="fade">
            <BadgeCheck className="ico" />
            Why RBM Tuition
          </p>
          <ul className="lean-reasons">
            {reasons.map(({ icon: Icon, title, description }, index) => (
              <li
                key={title}
                data-reveal="fade"
                style={{ "--reveal-delay": `${index * 60}ms` } as CSSProperties}
              >
                <span className="r-ico">
                  <Icon />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
