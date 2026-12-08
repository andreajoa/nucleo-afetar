"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqs } from "@/lib/data";

type FaqItem = { q: string; a: string };

export function Faq({
  count,
  items,
  idPrefix = "faq",
}: {
  count?: number;
  items?: readonly FaqItem[];
  idPrefix?: string;
}) {
  const [expanded, setExpanded] = useState<number | null>(0);
  const list = (items ?? faqs).slice(0, count);

  return (
    <div className="faq-list">
      {list.map((item, i) => (
        <div className="faq-item" key={item.q}>
          <h3>
            <button
              type="button"
              className="faq-button"
              aria-expanded={expanded === i}
              aria-controls={`${idPrefix}-answer-${i}`}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              <span>{item.q}</span>
              {expanded === i ? <Minus size={20} /> : <Plus size={20} />}
            </button>
          </h3>
          <div
            id={`${idPrefix}-answer-${i}`}
            className={`faq-answer ${expanded === i ? "faq-open" : ""}`}
            hidden={expanded !== i}
          >
            <p>{item.a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
