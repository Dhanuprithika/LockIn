import React from 'react';

/**
 * Reusable StatusChip:
 *  strong  -> teal-soft bg, teal text, label "Strong"
 *  weak    -> amber 15% bg, amber text, label "Weak"
 *  missing -> transparent, 1px #444 border, muted text, label "Missing"
 */
export const StatusChip = ({ status = 'missing' }) => {
  const norm = (status || '').toLowerCase();

  if (norm === 'strong') {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-teal-soft text-teal">
        Strong
      </span>
    );
  }

  if (norm === 'weak') {
    return (
      <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium bg-amber-soft text-amber-muted">
        Weak
      </span>
    );
  }

  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-medium border border-[#444] text-muted">
      Missing
    </span>
  );
};
