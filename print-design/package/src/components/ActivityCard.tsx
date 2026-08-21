import type { ReactNode } from 'react';

export interface ActivityCardProps {
  /** Section name. Make it imperative ("Finish the word") and it doubles as the
   *  instruction, so the card needs no separate instruction line. */
  title?: string;
  children?: ReactNode;
}

/** A bordered activity section. Never splits across a page break. */
export function ActivityCard({ title, children }: ActivityCardProps) {
  return (
    <section className="pp-card">
      {title && <h2 className="pp-card-title">{title}</h2>}
      {children}
    </section>
  );
}
