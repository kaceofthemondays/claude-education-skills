import type { ReactNode } from 'react';

export interface WorksheetFooterProps {
  /** Left side. Usually a `RewardBadge`. */
  children?: ReactNode;
  /** Right side — worksheet name, page number, whatever identifies the sheet
   *  once it is loose on a classroom floor. */
  note?: string;
}

/** The bottom strip. Sits at the foot of the page regardless of how full it is. */
export function WorksheetFooter({ children, note }: WorksheetFooterProps) {
  return (
    <footer className="pp-footer">
      <span>{children}</span>
      {note && <span>{note}</span>}
    </footer>
  );
}
