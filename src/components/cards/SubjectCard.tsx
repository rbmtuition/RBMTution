import Link from "next/link";
import type { Subject } from "@/data/subjects";
import { DataIcon } from "@/components/ui/DataIcon";

export function SubjectCard({ subject }: { subject: Subject }) {
  return (
    <Link href={`/subjects/${subject.slug}`} className="subject-tile">
      <span className="s-ico">
        <DataIcon name={subject.icon} className="ico" />
      </span>
      <span className="min-w-0">{subject.name}</span>
    </Link>
  );
}
