import type {ProductSpecs} from '~/lib/specs';
import {SPEC_LABELS, SPEC_ORDER} from '~/lib/specs';

/**
 * The "spec rule" — the repeating identity motif of the site.
 *
 * A hairline-ruled monospace strip set like the title block of an engineering
 * drawing. Any field that is missing is omitted rather than rendered as an
 * empty slot, so a partially specified product still produces a clean rule.
 */
export function SpecRule({
  specs,
  fields = ['material', 'gauge', 'finish'],
  showOrigin = false,
  className = '',
}: {
  specs: ProductSpecs;
  fields?: (keyof ProductSpecs)[];
  showOrigin?: boolean;
  className?: string;
}) {
  const present = fields.filter((field) => specs[field]);
  if (!present.length && !showOrigin) return null;

  return (
    <dl className={`spec-rule ${className}`.trim()}>
      {present.map((field) => (
        <div key={field} className="spec-rule__item">
          <dt className="visually-hidden">{SPEC_LABELS[field]}</dt>
          <dd>{specs[field]}</dd>
        </div>
      ))}
      {showOrigin ? (
        <div className="spec-rule__item">
          <dt className="visually-hidden">Origin</dt>
          <dd>Made in USA</dd>
        </div>
      ) : null}
    </dl>
  );
}

/** The full specification table used on product detail pages. */
export function SpecTable({specs}: {specs: ProductSpecs}) {
  const rows = SPEC_ORDER.filter((field) => specs[field]);
  if (!rows.length) return null;

  return (
    <div className="spec-table">
      <h2 className="eyebrow">Specifications</h2>
      <dl className="spec-table__list">
        {rows.map((field) => (
          <div key={field} className="spec-table__row">
            <dt>{SPEC_LABELS[field]}</dt>
            <dd>{specs[field]}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
