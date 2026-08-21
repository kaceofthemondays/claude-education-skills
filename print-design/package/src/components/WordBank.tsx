export interface WordBankProps {
  words: string[];
  label?: string;
}

/** A dashed box of words for the child to choose from. */
export function WordBank({ words, label = 'Word bank' }: WordBankProps) {
  return (
    <div className="pp-wordbank">
      <span className="pp-wordbank-label">{label}</span>
      {words.map((w, i) => <span key={i}>{w}</span>)}
    </div>
  );
}
