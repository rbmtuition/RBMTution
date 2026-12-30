import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SubjectDoodle } from "@/components/illustrations/SubjectDoodle";
import { DataIcon } from "@/components/ui/DataIcon";
import type { Subject } from "@/data/subjects";

export function CatalogSubjectCard({ subject }: { subject: Subject }) {
  const classes = subject.classes.replace(/(\d)\s*-\s*(\d)/, "$1–$2");

  return (
    <Link href={`/subjects/${subject.slug}`} className="subj-card group">
      <SubjectDoodle icon={subject.icon} className="subj-doodle" />
      <div className="subj-card-top">
        <span className="subj-card-ico">
          <DataIcon name={subject.icon} className="ico" />
        </span>
        <span className="subj-card-go" aria-hidden="true">
          <ArrowUpRight className="ico" />
        </span>
      </div>

      <h3>{subject.name}</h3>
      <span className="subj-card-classes">{classes}</span>
      <p>{subject.blurb}</p>
    </Link>
  );
}
