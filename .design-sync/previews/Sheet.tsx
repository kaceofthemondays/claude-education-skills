import {
  Sheet, WorksheetHeader, WorksheetFooter, InstructionBand,
  TracingBox, TracingRow, ActivityCard, SelfCheck, RewardBadge,
} from '@playful-pixels/worksheets';

/* A whole printed page, ported from print-design/examples. Each of these is a
   complete US Letter sheet — the card shows the page as it prints. */

export const LetterPractice = () => (
  <Sheet
    ageBand="5-7"
    header={<WorksheetHeader title="The Letter S s" />}
    footer={<WorksheetFooter note="Playful Pixels · The Letter S s"><RewardBadge>Great job!</RewardBadge></WorksheetFooter>}
  >
    <InstructionBand icon="✏️">Trace the letters, then write S s on your own.</InstructionBand>
    <TracingBox>
      <TracingRow support="solid">Ss Ss Ss</TracingRow>
      <TracingRow support="outline">Ss Ss Ss</TracingRow>
      <TracingRow support="ghost">Ss</TracingRow>
    </TracingBox>
    <ActivityCard title="Check my work">
      <SelfCheck items={['My letters sit on the line.', 'I started each S at the top.']} />
    </ActivityCard>
  </Sheet>
);

/* Same components, ages 3-5. Only the band changes — every dimension follows. */
export const EarlyYears = () => (
  <Sheet
    ageBand="3-5"
    header={<WorksheetHeader title="Shapes and Patterns" />}
    footer={<WorksheetFooter note="Playful Pixels · Shapes and Patterns"><RewardBadge>Great job!</RewardBadge></WorksheetFooter>}
  >
    <InstructionBand icon="🖍️">Trace the wiggly lines with your crayon.</InstructionBand>
    <TracingBox>
      <TracingRow support="solid">∼∼∼∼∼</TracingRow>
      <TracingRow support="outline">ooooo</TracingRow>
    </TracingBox>
  </Sheet>
);

/* How the page photocopies. Check every worksheet this way before a class set. */
export const PhotocopierPreview = () => (
  <Sheet
    ageBand="5-7"
    mono
    header={<WorksheetHeader title="The Letter S s" />}
    footer={<WorksheetFooter note="Photocopier preview"><RewardBadge>Great job!</RewardBadge></WorksheetFooter>}
  >
    <InstructionBand icon="✏️">Trace the letters, then write S s on your own.</InstructionBand>
    <TracingBox>
      <TracingRow support="solid">Ss Ss Ss</TracingRow>
      <TracingRow support="outline">Ss Ss Ss</TracingRow>
    </TracingBox>
  </Sheet>
);
