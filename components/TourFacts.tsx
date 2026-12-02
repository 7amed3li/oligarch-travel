// Tour-page fact blocks (checklist items 41–44): price table, worth-it
// capsule, "good to know" list and FAQ — all content arrives pre-built
// from data/facts.ts out of the page's own data objects; this component
// only renders it. The same FAQ strings are mirrored into FAQPage
// schema by the page (item 16 hygiene: verbatim, never markup-only).
import type { TourFacts as TourFactsData } from '@/data/facts';

export default function TourFacts({ facts }: { facts: TourFactsData }) {
  return (
    <div className="td-facts">
      <h2 className="td-facts-h">{facts.priceTitle}</h2>
      <table className="td-price-table">
        <tbody>
          {facts.rows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>{r.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {facts.mathLine ? <p className="td-facts-note">{facts.mathLine}</p> : null}

      {facts.worthText ? (
        <>
          <h2 className="td-facts-h">{facts.worthTitle}</h2>
          <p className="td-facts-p">{facts.worthText}</p>
        </>
      ) : null}

      <h2 className="td-facts-h">{facts.knowTitle}</h2>
      <ul className="td-facts-list">
        {facts.knowItems.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h2 className="td-facts-h">{facts.faqTitle}</h2>
      <div className="td-faq">
        {facts.faq.map((f) => (
          <div className="td-faq-item" key={f.q}>
            <h3>{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
