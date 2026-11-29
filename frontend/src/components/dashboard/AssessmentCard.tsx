import React from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { CircularProgress } from '../common/CircularProgress';

interface AssessmentCardProps {
  onViewReport?: () => void;
}

export const AssessmentCard: React.FC<AssessmentCardProps> = ({ onViewReport }) => {
  return (
    <div className="bg-darkBg-card rounded-xl p-4 sm:p-4.5 border border-borderMuted">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-xs sm:text-sm font-bold text-textPrimary tracking-tight">
          Assessment Summary
        </h2>
        <button
          onClick={onViewReport}
          className="text-[11px] font-medium text-tealAccent hover:underline flex items-center gap-1 transition-colors"
        >
          <span>View Report</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Score & Skill Highlights Row */}
      <div className="flex items-center gap-4 p-3 rounded-lg bg-darkBg-elevated border border-borderMuted/80">
        {/* Circular Indicator */}
        <div className="shrink-0">
          <CircularProgress
            percentage={84}
            size={64}
            strokeWidth={5}
            color="#54D6C2"
            trackColor="#193A37"
            sublabel="/ 100"
          />
        </div>

        {/* Skills Breakdown */}
        <div className="flex-1 space-y-1.5 text-xs">
          <div className="flex items-start gap-2">
            <CheckCircle2 className="w-3.5 h-3.5 text-tealAccent shrink-0 mt-0.5" />
            <div>
              <span className="text-[9px] text-textMuted uppercase tracking-wider block">
                Strongest Skill
              </span>
              <span className="text-xs font-bold text-textPrimary">React</span>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <AlertCircle className="w-3.5 h-3.5 text-textMuted shrink-0 mt-0.5" />
            <div>
              <span className="text-[9px] text-textMuted uppercase tracking-wider block">
                Needs Improvement
              </span>
              <span className="text-xs font-bold text-textPrimary">Embeddings</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
