import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { CheckCircle2 } from "lucide-react";

type CatalogHelpProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  prep: string[];
  children: ReactNode;
};

export function CatalogHelp({
  icon: Icon,
  title,
  description,
  prep,
  children,
}: CatalogHelpProps) {
  return (
    <div className="catalog-help" data-reveal="fade">
      <div className="catalog-help-copy">
        <span className="catalog-help-ico" aria-hidden="true">
          <Icon className="ico" />
        </span>
        <div>
          <h3>{title}</h3>
          <p>{description}</p>
          <div className="catalog-prep">
            <span className="catalog-prep-label">Have this handy</span>
            <ul className="catalog-prep-list">
              {prep.map((item) => (
                <li key={item}>
                  <CheckCircle2 className="ico" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="catalog-help-actions">{children}</div>
    </div>
  );
}
