export interface SelfCheckProps {
  /** One statement per box, written in the child's voice and about something
   *  they can actually see in their own work ("My letters sit on the line"),
   *  not about effort. */
  items: string[];
}

/** A checklist the child ticks after finishing. Boxes are half-inch targets. */
export function SelfCheck({ items }: SelfCheckProps) {
  return (
    <div className="pp-check">
      {items.map((t, i) => (
        <div key={i} className="pp-check-item">
          <span className="pp-checkbox" />
          <span>{t}</span>
        </div>
      ))}
    </div>
  );
}
