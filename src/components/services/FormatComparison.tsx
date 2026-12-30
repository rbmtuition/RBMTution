import {
  Home,
  Layers,
  Monitor,
  UserRound,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { FormatScenes } from "@/components/illustrations/FormatScenes";

type FormatRow = {
  icon: LucideIcon;
  name: string;
  bestFor: string;
  attention: string;
  where: string;
};

const formats: FormatRow[] = [
  {
    icon: Home,
    name: "Home Tuition",
    bestFor: "A steady school routine with in-person attention at home.",
    attention: "One-to-one",
    where: "At your home",
  },
  {
    icon: Monitor,
    name: "Online Tuition",
    bestFor: "Flexible schedules, travel days or classes outside Delhi NCR.",
    attention: "One-to-one",
    where: "Live video",
  },
  {
    icon: UserRound,
    name: "One-to-One Tuition",
    bestFor: "A plan built around one student's pace, gaps and exam goal.",
    attention: "One-to-one",
    where: "Home or online",
  },
  {
    icon: Users,
    name: "Group Classes",
    bestFor: "Siblings, friends or neighbours at a similar level.",
    attention: "Small group",
    where: "Shared sessions",
  },
];

export function FormatComparison() {
  return (
    <div className="format-compare">
      <div className="format-compare-head">
        <div>
          <p className="eyebrow">
            <Layers className="ico" aria-hidden="true" />
            Side by side
          </p>
          <h3>Compare formats at a glance</h3>
        </div>
        <p>
          The right format depends on routine, attention and where your child
          learns best.
        </p>
      </div>

      <FormatScenes />

      <div className="format-table-wrap">
        <table className="format-table">
          <thead>
            <tr>
              <th scope="col">Format</th>
              <th scope="col">Best for</th>
              <th scope="col">Attention</th>
              <th scope="col">Where</th>
            </tr>
          </thead>
          <tbody>
            {formats.map(({ icon: Icon, name, bestFor, attention, where }) => (
              <tr key={name}>
                <th scope="row">
                  <span className="format-name">
                    <span className="format-ico" aria-hidden="true">
                      <Icon className="ico" />
                    </span>
                    <span>{name}</span>
                  </span>
                </th>
                <td data-label="Best for">{bestFor}</td>
                <td data-label="Attention">{attention}</td>
                <td data-label="Where">{where}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="format-compare-foot">
        Exam preparation, doubt solving, test series and homework help can be
        added to any format.
      </p>
    </div>
  );
}
