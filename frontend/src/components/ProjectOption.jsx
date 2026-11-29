import React from 'react';

/**
 * Reusable ProjectOption:
 * project title (bold), description (muted, max 15 words), level chip (Beginner / Intermediate).
 * Click selects one (teal border). Only one can be selected.
 */
export const ProjectOption = ({
  id,
  title,
  description,
  level,
  isSelected,
  onSelect
}) => {
  return (
    <div
      onClick={() => onSelect(id)}
      className={`p-4 rounded-xl border cursor-pointer transition-all flex flex-col justify-between ${
        isSelected
          ? 'bg-teal-soft/40 border-teal shadow-xs'
          : 'bg-card/70 border-border hover:border-muted'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[10px] font-semibold tracking-wider uppercase text-muted">
            {level}
          </span>
          {isSelected && (
            <span className="w-2 h-2 rounded-full bg-teal"></span>
          )}
        </div>
        <h4 className="text-sm font-bold text-text tracking-tight">
          {title}
        </h4>
        <p className="text-xs text-muted mt-1 leading-relaxed">
          {description}
        </p>
      </div>
      <div className="mt-3 pt-2 border-t border-border/60">
        <span className={`text-[11px] font-medium ${isSelected ? 'text-teal font-bold' : 'text-muted'}`}>
          {isSelected ? 'Selected project' : 'Click to select'}
        </span>
      </div>
    </div>
  );
};
