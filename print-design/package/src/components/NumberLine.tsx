export interface NumberLineProps {
  from: number;
  to: number;
  /** Interval between ticks. Default 1. */
  step?: number;
  /** Hide the numerals, leaving bare ticks for the child to label. */
  hideLabels?: boolean;
}

/**
 * A labelled number line.
 *
 * @example <NumberLine from={0} to={10} />
 */
export function NumberLine({ from, to, step = 1, hideLabels }: NumberLineProps) {
  const ticks: number[] = [];
  for (let n = from; n <= to; n += step) ticks.push(n);
  return (
    <div className="pp-numberline">
      <div className="pp-numberline-track">
        {ticks.map((n) => (
          <span key={n} className="pp-numberline-tick">
            {!hideLabels && <span>{n}</span>}
          </span>
        ))}
      </div>
    </div>
  );
}
