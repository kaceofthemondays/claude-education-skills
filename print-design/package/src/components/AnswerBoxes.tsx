import type { ReactNode } from 'react';

export interface AnswerBox {
  /** What is printed in the box. Leave undefined for a box the child fills in. */
  content?: ReactNode;
  /** Marks this box as the worked example — it prints filled. Give the first
   *  one in a sequence, so a child sees what a correct answer looks like. */
  given?: boolean;
}

export interface AnswerBoxesProps {
  boxes: AnswerBox[];
}

/**
 * A row of square write-in boxes, sized so a child of this age band can fit
 * their handwriting. Wraps to a new line when it runs out of width.
 *
 * @example
 * <AnswerBoxes boxes={[{ content: 's', given: true }, {}, {}]} />
 */
export function AnswerBoxes({ boxes }: AnswerBoxesProps) {
  return (
    <div className="pp-boxes">
      {boxes.map((b, i) => (
        <div key={i} className={b.given ? 'pp-box is-given' : 'pp-box'}>{b.content}</div>
      ))}
    </div>
  );
}
