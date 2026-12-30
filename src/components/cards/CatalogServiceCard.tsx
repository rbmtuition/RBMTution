import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { DataIcon } from "@/components/ui/DataIcon";
import type { Service } from "@/data/services";

export function CatalogServiceCard({ service }: { service: Service }) {
  return (
    <Link href={`/services/${service.slug}`} className="svc-card group">
      <div className="svc-card-top">
        <span className="svc-card-ico">
          <DataIcon name={service.icon} className="ico" />
        </span>
        <span className="svc-card-go" aria-hidden="true">
          <ArrowUpRight className="ico" />
        </span>
      </div>

      <h3>{service.name}</h3>
      <p>{service.blurb}</p>

      <div className="svc-card-foot">
        <span className="svc-card-cta">
          Explore service
          <ArrowRight className="ico" aria-hidden="true" />
        </span>
        <span className="svc-card-demo">
          <Sparkles className="ico" aria-hidden="true" />
          Free demo
        </span>
      </div>
    </Link>
  );
}
