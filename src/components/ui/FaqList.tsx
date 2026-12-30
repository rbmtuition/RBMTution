import type { CSSProperties } from "react";
import { Plus } from "lucide-react";
import type { Faq } from "@/data/faqs";

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq-list">
      {items.map((faq, index) => (
        <details
          key={faq.question}
          className="faq-item group"
          data-reveal="fade"
          style={
            {
              "--reveal-delay": `${Math.min(index, 7) * 45}ms`,
            } as CSSProperties
          }
        >
          <summary>
            <span>{faq.question}</span>
            <span className="faq-ico">
              <Plus className="ico" />
            </span>
          </summary>
          <p className="faq-a">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
