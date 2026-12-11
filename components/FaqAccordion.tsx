'use client';

// FAQ accordion (Ulas live standard, applied sitewide 2026-12-11):
// one card per question, chevron in a circle that rotates on open,
// smooth open/close, first item open, one item open at a time.
// Every question and answer is server-rendered into the HTML (this
// client component hydrates over the SSR markup), so the full FAQ
// text stays crawlable and keeps mirroring the FAQPage schema
// verbatim. Closed panels are only visually collapsed, never
// removed from the DOM.
import { useId, useState } from 'react';

export interface FaqAccordionItem {
  q: string;
  a: string;
}

export default function FaqAccordion({ items }: { items: FaqAccordionItem[] }) {
  const [open, setOpen] = useState(0);
  const baseId = useId().replace(/[^a-zA-Z0-9]/g, '');

  return (
    <div className="td-faq">
      {items.map((f, i) => {
        const isOpen = open === i;
        const buttonId = `faq-${baseId}-btn-${i}`;
        const panelId = `faq-${baseId}-panel-${i}`;
        return (
          <div className={isOpen ? 'td-faq-item is-open' : 'td-faq-item'} key={f.q}>
            <h3 className="td-faq-heading">
              <button
                type="button"
                id={buttonId}
                className="td-faq-btn"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                <span className="td-faq-q">{f.q}</span>
                <span className="td-faq-chev" aria-hidden="true">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className="td-faq-panel"
            >
              <div className="td-faq-panel-in">
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
