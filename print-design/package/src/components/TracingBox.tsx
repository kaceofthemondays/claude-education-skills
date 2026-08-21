import type { ReactNode } from 'react';

export interface TracingBoxProps {
  /** `TracingRow` elements. Step the support down across them. */
  children?: ReactNode;
}

/**
 * The dashed container that holds handwriting rows.
 *
 * @example
 * <TracingBox>
 *   <TracingRow support="solid">Ss Ss Ss</TracingRow>
 *   <TracingRow support="outline">Ss Ss Ss</TracingRow>
 *   <TracingRow support="ghost">Ss</TracingRow>
 * </TracingBox>
 */
export function TracingBox({ children }: TracingBoxProps) {
  return <section className="pp-trace">{children}</section>;
}
