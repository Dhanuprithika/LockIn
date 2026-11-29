import React from 'react';
import { Compass } from 'lucide-react';

/**
 * Reusable RoleCard for Section 4 Careers:
 * - Top-left: role icon in a teal-soft circle
 * - Role name (20px, bold)
 * - BIG match number top-right e.g. "92%" in teal, with tiny muted label "match"
 * - One-line reason (muted, max 15 words)
 * - #1 card has teal border and chip "Best fit"
 */
export const RoleCard = ({
  role,
  matchPercent,
  reason,
  isBestFit = false,
  onClick
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-card rounded-card p-6 border transition-all cursor-pointer card-hover flex flex-col justify-between ${
        isBestFit ? 'border-teal' : 'border-border'
      }`}
    >
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="w-10 h-10 rounded-full bg-teal-soft flex items-center justify-center text-teal shrink-0">
            <Compass className="w-5 h-5" />
          </div>

          <div className="text-right">
            <div className="text-2xl font-bold text-teal leading-none">
              {matchPercent}%
            </div>
            <span className="text-[10px] text-muted font-medium uppercase tracking-wider block mt-0.5">
              match
            </span>
          </div>
        </div>

        {/* Role Name */}
        <div className="mt-4 flex items-center gap-2">
          <h3 className="text-xl font-bold text-text tracking-tight">
            {role}
          </h3>
          {isBestFit && (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal text-black shrink-0">
              Best fit
            </span>
          )}
        </div>

        {/* One-line reason */}
        <p className="text-xs text-muted mt-2 leading-relaxed">
          {reason}
        </p>
      </div>
    </div>
  );
};
