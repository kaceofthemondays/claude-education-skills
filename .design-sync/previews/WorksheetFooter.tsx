import { WorksheetFooter, RewardBadge } from '@playful-pixels/worksheets';

export const WithBadge = () => (
  <WorksheetFooter note="Playful Pixels · The Letter S s · 1 of 2">
    <RewardBadge>Great job!</RewardBadge>
  </WorksheetFooter>
);

export const NoteOnly = () => (
  <WorksheetFooter note="Playful Pixels · Shapes and Patterns" />
);
