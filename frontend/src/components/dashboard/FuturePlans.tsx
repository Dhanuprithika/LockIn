import React from 'react';
import { Compass, Clock, CheckSquare } from 'lucide-react';
import { FuturePlanItem } from '../../types/dashboard';

interface FuturePlansProps {
  plans: FuturePlanItem[];
}

export const FuturePlans: React.FC<FuturePlansProps> = ({ plans }) => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-cardBorder shadow-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Compass className="w-4 h-4 text-primary" />
          <h2 className="text-base font-bold text-navy tracking-tight">Future Plans & Goals</h2>
        </div>
        <span className="text-[11px] font-medium text-navy-muted">Short-term targets</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="p-3.5 rounded-xl border border-cardBorder bg-background/50 hover:bg-background transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                  {plan.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] text-navy-muted">
                  <Clock className="w-3 h-3" />
                  {plan.targetDate}
                </span>
              </div>
              <p className="text-xs font-semibold text-navy leading-snug">
                {plan.title}
              </p>
            </div>
            <div className="mt-2.5 pt-2 border-t border-cardBorder/60 flex items-center justify-between text-[11px] text-navy-muted">
              <span className="inline-flex items-center gap-1">
                <CheckSquare className="w-3 h-3 text-primary" /> On Track
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
