import { authorityLegend, editorialLegend } from "@/lib/authority";

/** Explains the authority labels wherever sources are compared. */
export function AuthorityLegend() {
  return (
    <details className="text-sm text-ink-2">
      <summary className="cursor-pointer py-2.5 font-medium text-ink">What the guidance types mean</summary>
      <p className="mt-2 font-semibold text-ink">From published sources</p>
      <dl className="mt-1 space-y-1.5">
        {authorityLegend.map((authority) => (
          <div key={authority.label}>
            <dt className="inline font-semibold text-ink">{authority.label}. </dt>
            <dd className="inline">{authority.meaning}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 font-semibold text-ink">Shortcut editorial</p>
      <dl className="mt-1 space-y-1.5">
        {editorialLegend.map((authority) => (
          <div key={authority.label}>
            <dt className="inline font-semibold text-ink">{authority.label}. </dt>
            <dd className="inline">{authority.meaning}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
