import { TracingBox, TracingRow } from '@playful-pixels/worksheets';

/* Ported from print-design/examples/letter-Ss-age-5-7.html — the canonical
   fading sequence: solid, outline, ghost, then the child's own. */
export const LetterFade = () => (
  <TracingBox>
    <TracingRow support="solid">Ss Ss Ss</TracingRow>
    <TracingRow support="outline">Ss Ss Ss</TracingRow>
    <TracingRow support="ghost">Ss</TracingRow>
  </TracingBox>
);

/* Ported from print-design/examples/shapes-and-patterns-age-3-5.html. */
export const PrewritingPatterns = () => (
  <TracingBox>
    <TracingRow support="solid">∼∼∼∼∼</TracingRow>
    <TracingRow support="outline">ooooo</TracingRow>
  </TracingBox>
);
