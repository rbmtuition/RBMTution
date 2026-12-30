import { MapPin } from "lucide-react";
import { NcrCoverageMap } from "@/components/illustrations/NcrCoverageMap";

const steps = [
  {
    title: "Share your locality",
    copy: "Sector, society or nearest landmark.",
  },
  {
    title: "Confirm local availability",
    copy: "We check verified tutors near you.",
  },
  {
    title: "Meet your tutor",
    copy: "Free demo at home or online.",
  },
];

export function LocalityMatch() {
  return (
    <div className="loc-match" data-reveal="fade">
      <div className="loc-match-lead">
        <p className="eyebrow">
          <MapPin className="ico" aria-hidden="true" />
          Local matching
        </p>
        <h3>From your locality to a free demo</h3>
        <p>
          We confirm nearby tutor availability first, then arrange a demo at
          home or online.
        </p>
        <div className="loc-match-map">
          <NcrCoverageMap className="loc-map-svg" />
        </div>
      </div>
      <ol className="loc-match-steps">
        {steps.map((step, index) => (
          <li key={step.title}>
            <span className="loc-match-num" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div>
              <strong>{step.title}</strong>
              <p>{step.copy}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
