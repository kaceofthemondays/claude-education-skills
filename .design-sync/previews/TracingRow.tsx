import { TracingRow } from '@playful-pixels/worksheets';

/* The support level is the axis that most changes how a row reads, so the
   sweep below is the story set: it is also the order a real worksheet uses. */

export const Solid = () => <TracingRow support="solid">Ss Ss Ss</TracingRow>;

export const Outline = () => <TracingRow support="outline">Ss Ss Ss</TracingRow>;

export const Ghost = () => <TracingRow support="ghost">Ss</TracingRow>;

export const Unaided = () => <TracingRow support="none" />;

export const Descenders = () => <TracingRow support="solid">g y p j q</TracingRow>;
