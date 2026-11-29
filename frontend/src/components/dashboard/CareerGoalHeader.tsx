import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface CareerGoalHeaderProps {
  careerTitle: string;
  careerDescription?: string;
  onDetailsClick?: () => void;
}

export const CareerGoalHeader: React.FC<CareerGoalHeaderProps> = ({
  careerTitle,
  careerDescription = 'Your selected career path and learning journey.',
  onDetailsClick
}) => {
  return (
    <div className="flex items-center justify-between py-1.5 border-b border-borderMuted/70">
      <div>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-tealAccent"></span>
          <span className="text-[10px] uppercase font-bold tracking-wider text-tealAccent">
            YOUR CAREER GOAL
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-textPrimary tracking-tight mt-0.5">
          {careerTitle}
        </h1>
        <p className="text-xs text-textSecondary mt-0.5">
          {careerDescription}
        </p>
      </div>

      <button
        onClick={onDetailsClick}
        className="px-3 py-1.5 rounded-lg bg-darkBg-card hover:bg-darkBg-elevated border border-borderMuted text-textSecondary hover:text-tealAccent transition-colors flex items-center gap-1.5 text-xs shrink-0"
        title="View Career Goal Details"
      >
        <span className="hidden sm:inline font-medium">Details</span>
        <ArrowUpRight className="w-3.5 h-3.5" />
      </button>
    </div>
  );
};
