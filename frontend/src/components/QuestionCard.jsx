import React from 'react';

/**
 * Reusable QuestionCard:
 * Question text (20px), then 4 option buttons stacked, full width, each with letter badge A/B/C/D.
 * Selected option = teal border + teal-soft bg.
 * No correct/wrong reveal during quiz.
 */
export const QuestionCard = ({
  question,
  options = [],
  selectedIndex,
  onSelectOption
}) => {
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="bg-card border border-border rounded-card p-6 space-y-6">
      <h2 className="text-xl font-bold text-text leading-snug">
        {question}
      </h2>

      <div className="space-y-3">
        {options.map((option, idx) => {
          const isSelected = selectedIndex === idx;

          return (
            <button
              key={idx}
              type="button"
              onClick={() => onSelectOption(idx)}
              className={`w-full text-left p-4 rounded-xl border flex items-center gap-3.5 transition-colors ${
                isSelected
                  ? 'border-teal bg-teal-soft text-text'
                  : 'border-border bg-card/60 hover:border-muted text-muted hover:text-text'
              }`}
            >
              <span
                className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                  isSelected
                    ? 'bg-teal text-black'
                    : 'bg-border text-muted'
                }`}
              >
                {letters[idx]}
              </span>
              <span className="text-sm font-medium leading-relaxed">
                {option}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
