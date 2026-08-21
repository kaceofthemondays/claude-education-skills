export interface CutLineProps {
  /** Decorative scissors. Default ✂️. */
  icon?: string;
}

/** A dashed cut-here line for pages with pieces to cut out. */
export function CutLine({ icon = '✂️' }: CutLineProps) {
  return (
    <div className="pp-cut">
      <span aria-hidden="true">{icon}</span>
    </div>
  );
}
