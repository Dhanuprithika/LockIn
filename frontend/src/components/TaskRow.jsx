import React from 'react';
import { Check } from 'lucide-react';

/**
 * Reusable TaskRow:
 * Checkbox + one-line task title + muted hours on the right, e.g. "2h"
 */
export const TaskRow = ({ id, title, hours, completed, onToggle }) => {
  return (
    <div
      onClick={() => onToggle && onToggle(id)}
      className="flex items-center justify-between gap-3 p-3 rounded-lg bg-card/60 border border-border/80 hover:border-teal/50 cursor-pointer transition-colors"
    >
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggle && onToggle(id);
          }}
          className={`w-5 h-5 rounded flex items-center justify-center transition-colors shrink-0 ${
            completed
              ? 'bg-teal text-black'
              : 'border border-border hover:border-teal/60 bg-transparent'
          }`}
          aria-label={completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {completed && <Check className="w-3.5 h-3.5 stroke-[3]" />}
        </button>
        <span
          className={`text-xs font-medium truncate ${
            completed ? 'text-muted line-through' : 'text-text'
          }`}
        >
          {title}
        </span>
      </div>
      {hours && (
        <span className="text-xs text-muted font-mono shrink-0">
          {hours}
        </span>
      )}
    </div>
  );
};
