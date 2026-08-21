import type { ReactNode } from 'react';
import type { TracingSupport } from '../types';

export interface TracingRowProps {
  /** The letters to trace. Omit entirely for an unaided row. */
  children?: ReactNode;
  /** How much help this row gives. Default `solid`. */
  support?: TracingSupport;
}

/**
 * One ruled writing row: headline, dotted midline, baseline. The rules are
 * positioned from the tracing font's measured metrics, so letters land on them
 * exactly — never place tracing text in a plain box instead.
 *
 * Ascenders touch the headline; capitals sit a few percent below it, because
 * this font's capitals are shorter than its ascenders. That is correct.
 *
 * Descenders on g, y and p fall into the gap below the row.
 */
export function TracingRow({ children, support = 'solid' }: TracingRowProps) {
  const mod = support === 'outline' ? ' is-outline' : support === 'ghost' ? ' is-ghost' : '';
  return (
    <div className="pp-hw-row">
      {support !== 'none' && children ? (
        <span className={`pp-hw-text${mod}`}>{children}</span>
      ) : null}
    </div>
  );
}
