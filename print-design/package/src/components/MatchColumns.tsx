export interface MatchItem {
  /** What the child reads. If you include an emoji, **pair it with its word** —
   *  a picture photocopies as a grey blob and must never be the only thing to
   *  decode. */
  label: string;
}

export interface MatchColumnsProps {
  left: MatchItem[];
  right: MatchItem[];
}

/**
 * Two columns with dots to draw lines between. Each row is at least a
 * half-inch tall so a pencil line has somewhere to land.
 *
 * @example
 * <MatchColumns
 *   left={[{ label: '🌞 sun' }, { label: '🧦 sock' }]}
 *   right={[{ label: 'm' }, { label: 's' }]}
 * />
 */
export function MatchColumns({ left, right }: MatchColumnsProps) {
  const col = (items: MatchItem[]) => (
    <div className="pp-match-col">
      {items.map((it, i) => (
        <div key={i} className="pp-match-item">
          <span className="pp-dot" />
          <span>{it.label}</span>
        </div>
      ))}
    </div>
  );
  return <div className="pp-match">{col(left)}{col(right)}</div>;
}
