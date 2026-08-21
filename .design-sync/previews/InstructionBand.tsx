import { InstructionBand } from '@playful-pixels/worksheets';

export const Tracing = () => (
  <InstructionBand icon="✏️">Trace the letters, then write S s on your own.</InstructionBand>
);

export const Matching = () => (
  <InstructionBand icon="✏️">Draw a line to each first sound.</InstructionBand>
);

/* Ages 3-5: read aloud by an adult, one action a three-year-old can hold. */
export const ReadAloud = () => (
  <InstructionBand icon="🖍️">Trace the wiggly lines with your crayon.</InstructionBand>
);

export const WithoutIcon = () => (
  <InstructionBand>Count the circles. Write how many.</InstructionBand>
);
