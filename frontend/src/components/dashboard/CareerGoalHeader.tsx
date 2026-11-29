import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface CareerGoalHeaderProps {
  onDetailsClick?: () => void;
}

export const CareerGoalHeader: React.FC<CareerGoalHeaderProps> = ({ onDetailsClick }) => {
  return (
    <div className="flex items-center justify-between py-2 border-b border-borderMuted/80">
      <div>
        <span className="text-[10px] uppercase font-bold tracking-wider text-tealAccent block">
          YOUR CAREER GOAL
        </span>
        <h1 className="text-xl sm:text-2xl font-bold text-textPrimary tracking-tight mt-0.5">
          AI Full Stack Engineer
        </h1>
        <p className="text-xs text-textSecondary mt-0.5">
          Your selected career path and learning journey.
        </p>
      </div>

      <button
        onClick={onDetailsClick}
        className="p-2 rounded-lg bg-darkBg-card hover:bg-darkBg-elevated border border-borderMuted text-textSecondary hover:text-tealAccent transition-colors flex items-center gap-1.5 text-xs"
        title="View Career Goal Details"
      >
        <span className="hidden sm:inline text-xs font-medium">Details</span>
        <ArrowUpRight className="w-4 h-4" />
      </button>
    </div>
  );
};
