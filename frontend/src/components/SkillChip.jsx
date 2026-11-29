import React from 'react';
import { StatusChip } from './StatusChip';

/**
 * Reusable SkillChip:
 * skill name + StatusChip
 * e.g. "Python [Strong]", "Statistics [Weak]", "SQL [Missing]"
 */
export const SkillChip = ({ name, status }) => {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-card border border-border">
      <span className="text-xs font-medium text-text">{name}</span>
      {status && <StatusChip status={status} />}
    </div>
  );
};
