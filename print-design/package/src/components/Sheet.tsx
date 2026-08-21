import type { ReactNode } from 'react';
import type { AgeBand } from '../types';

export interface SheetProps {
  /** Which child this page is for. Required — it carries every dimension token. */
  ageBand: AgeBand;
  /** The activities. Placed in the page's main region, which grows to push the footer down. */
  children?: ReactNode;
  /** Title block. Use `WorksheetHeader`. */
  header?: ReactNode;
  /** Bottom strip. Use `WorksheetFooter`. */
  footer?: ReactNode;
  /** Preview the page as a black-and-white photocopier renders it. Check every
   *  worksheet this way before printing a class set. */
  mono?: boolean;
  className?: string;
}

/**
 * One printed page. **Every worksheet must be wrapped in this** — the age band
 * class it applies is where all the sizing tokens live, so components used
 * outside a Sheet render at the wrong size with no error.
 *
 * One Sheet per page; render several in sequence for a multi-page worksheet
 * and the page breaks are handled for you.
 *
 * @example
 * <Sheet ageBand="5-7" header={<WorksheetHeader title="The Letter S s" />}>
 *   <InstructionBand>Trace the letters.</InstructionBand>
 * </Sheet>
 */
export function Sheet({ ageBand, children, header, footer, mono, className }: SheetProps) {
  const classes = ['pp-sheet', `pp-age-${ageBand}`, mono ? 'pp-mono' : '', className || '']
    .filter(Boolean).join(' ');
  return (
    <div className={classes}>
      {header}
      <main className="pp-main">{children}</main>
      {footer}
    </div>
  );
}
