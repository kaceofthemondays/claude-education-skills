import { ActivityCard, AnswerBoxes, MatchColumns, SelfCheck, WordBank } from '@playful-pixels/worksheets';

export const WithAnswerBoxes = () => (
  <ActivityCard title="Finish the word">
    <WordBank words={['sit', 'sad', 'sun']} />
    <AnswerBoxes boxes={[{ content: 's', given: true }, {}, {}]} />
  </ActivityCard>
);

export const WithMatching = () => (
  <ActivityCard title="Match the sound">
    <MatchColumns
      left={[{ label: '🌞 sun' }, { label: '🧦 sock' }, { label: '🐍 snake' }]}
      right={[{ label: 'm' }, { label: 's' }, { label: 't' }]}
    />
  </ActivityCard>
);

export const WithSelfCheck = () => (
  <ActivityCard title="Check my work">
    <SelfCheck items={['My letters sit on the line.', 'I started each S at the top.']} />
  </ActivityCard>
);

/* An imperative title carries the instruction, so the card needs no band. */
export const Untitled = () => (
  <ActivityCard>
    <AnswerBoxes boxes={[{ content: '3', given: true }, {}, {}]} />
  </ActivityCard>
);
