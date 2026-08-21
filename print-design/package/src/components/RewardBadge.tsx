import type { ReactNode } from 'react';

export interface RewardBadgeProps {
  children: ReactNode;
  /** Decorative emoji. Default ⭐. */
  icon?: string;
}

/**
 * The yellow "Great job!" badge. Yellow is the only fill in this system whose
 * greyscale value passes contrast for text, which is why the badge is yellow
 * and not pink.
 */
export function RewardBadge({ children, icon = '⭐' }: RewardBadgeProps) {
  return (
    <span className="pp-badge">
      <span className="pp-icon" aria-hidden="true">{icon}</span>
      {children}
    </span>
  );
}
