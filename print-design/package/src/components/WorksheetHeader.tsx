export interface WorksheetHeaderProps {
  /** The worksheet's name. Keep it short — it sets at 32px. */
  title: string;
  /** Show writable Name and Date rules. Default true. */
  showNameDate?: boolean;
  nameLabel?: string;
  dateLabel?: string;
}

/**
 * Title block with writable Name and Date rules — real rules, not a row of
 * underscores, so a child has a straight line to write on.
 */
export function WorksheetHeader({
  title, showNameDate = true, nameLabel = 'Name', dateLabel = 'Date',
}: WorksheetHeaderProps) {
  return (
    <header className="pp-header">
      <h1 className="pp-title">{title}</h1>
      {showNameDate && (
        <div className="pp-namedate">
          <span>{nameLabel}</span>
          <span className="pp-date">{dateLabel}</span>
        </div>
      )}
    </header>
  );
}
