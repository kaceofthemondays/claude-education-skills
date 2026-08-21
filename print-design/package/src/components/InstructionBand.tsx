import type { ReactNode } from 'react';

export interface InstructionBandProps {
  /** What to do. **One instruction, one sentence, verb first.** For ages 3-5
   *  write it for an adult to read aloud, and keep it to one action a
   *  three-year-old can hold in mind. */
  children: ReactNode;
  /** Decorative emoji. Never put meaning here — emoji photocopy as grey blobs. */
  icon?: string;
}

/**
 * The yellow instruction strip. Place it **directly above the activity it
 * governs** — an instruction a child must remember while looking somewhere
 * else costs working memory to the layout itself (split-attention effect).
 *
 * Give each activity its own band rather than stacking two instructions in one.
 */
export function InstructionBand({ children, icon }: InstructionBandProps) {
  return (
    <p className="pp-instruction">
      {icon && <span className="pp-icon" aria-hidden="true">{icon}</span>}
      {children}
    </p>
  );
}
