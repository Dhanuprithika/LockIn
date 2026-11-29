import React from 'react';
import { Clock, ArrowRight, CalendarDays } from 'lucide-react';

interface UpcomingPlansCardProps {
  onViewAll?: () => void;
}

export const UpcomingPlansCard: React.FC<UpcomingPlansCardProps> = ({ onViewAll }) => {
  const plans = [
    {
      title: 'Skill reassessment',
      date: 'Dec 03',
    },
    {
      title: 'Next learning milestone',
      date: 'Dec 05',
    },
    {
      title: 'Project checkpoint',
      date: 'Dec 10',
    },
  ];

  return (
    <div className="bg-darkBg-card rounded-xl p-4 sm:p-4.5 border border-borderMuted">
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-tealAccent" />
          <h2 className="text-xs sm:text-sm font-bold text-textPrimary tracking-tight">
            Upcoming Plans
          </h2>
        </div>
        <button
          onClick={onViewAll}
          className="text-[11px] font-medium text-tealAccent hover:underline flex items-center gap-1 transition-colors"
        >
          <span>View All</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Plans List */}
      <div className="space-y-1.5">
        {plans.map((plan, idx) => (
          <div
            key={idx}
            className="p-2 rounded-lg bg-darkBg-elevated/70 border border-borderMuted/60 flex items-center justify-between gap-2.5 text-xs"
          >
            <span className="font-medium text-textPrimary">
              {plan.title}
            </span>
            <div className="flex items-center gap-1.5 text-textMuted shrink-0">
              <CalendarDays className="w-3 h-3 text-tealAccent" />
              <span className="text-[10px] font-semibold text-textSecondary">{plan.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
