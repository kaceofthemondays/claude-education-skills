/** Which child the sheet is for. Sets every dimension on the page at once —
 *  writing-row height, letter size, answer boxes, body text and line weights
 *  all rescale from this one value. */
export type AgeBand = '3-5' | '5-7' | '7-9';

/** How much help a tracing row gives. Rows in a box should step down through
 *  these in order: the scaffold is withdrawn inside the page, not across the
 *  week (Renkl & Atkinson, 2003). */
export type TracingSupport = 'solid' | 'outline' | 'ghost' | 'none';
