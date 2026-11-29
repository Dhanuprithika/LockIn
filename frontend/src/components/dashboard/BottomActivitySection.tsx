import React from 'react';
import { Clock, CheckCircle2, Flame, Bot, ArrowRight } from 'lucide-react';

interface BottomActivitySectionProps {
  onNavigateMentor?: () => void;
}

export const BottomActivitySection: React.FC<BottomActivitySectionProps> = ({
  onNavigateMentor
}) => {
  return (
    <div className="bg-darkBg-card rounded-xl border border-borderMuted p-3.5 sm:p-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4 items-center">
        
        {/* Left Side: Three Learning Statistics */}
        <div className="md:col-span-7 lg:col-span-8 grid grid-cols-3 divide-x divide-borderMuted/80 text-center">
          
          {/* Stat 1: Learning Hours */}
          <div className="px-2 sm:px-3 flex flex-col items-center justify-center">
            <div className="flex items-center gap-1.5 text-textMuted mb-0.5">
              <Clock className="w-3 h-3 text-tealAccent" />
              <span className="text-[10px] font-medium hidden sm:inline">Learning Hours</span>
            </div>
            <span className="text-sm sm:text-base font-bold text-textPrimary tracking-tight">
              42.5 hrs
            </span>
            <span className="text-[9px] text-textMuted sm:hidden">Hours</span>
          </div>

          {/* Stat 2: Completed Milestones */}
          <div className="px-2 sm:px-3 flex flex-col items-center justify-center">
            <div className="flex items-center gap-1.5 text-textMuted mb-0.5">
              <CheckCircle2 className="w-3 h-3 text-tealAccent" />
              <span className="text-[10px] font-medium hidden sm:inline">Milestones</span>
            </div>
            <span className="text-sm sm:text-base font-bold text-textPrimary tracking-tight">
              3/8
            </span>
            <span className="text-[9px] text-textMuted sm:hidden">Completed</span>
          </div>

          {/* Stat 3: Learning Streak */}
          <div className="px-2 sm:px-3 flex flex-col items-center justify-center">
            <div className="flex items-center gap-1.5 text-textMuted mb-0.5">
              <Flame className="w-3 h-3 text-tealAccent" />
              <span className="text-[10px] font-medium hidden sm:inline">Streak</span>
            </div>
            <span className="text-sm sm:text-base font-bold text-textPrimary tracking-tight">
              14-day
            </span>
            <span className="text-[9px] text-textMuted sm:hidden">Streak</span>
          </div>

        </div>

        {/* Right Side: AI Career Mentor Shortcut */}
        <div className="md:col-span-5 lg:col-span-4 md:border-l md:border-borderMuted/80 md:pl-4">
          <button
            onClick={onNavigateMentor}
            className="w-full group p-2.5 sm:p-3 rounded-lg bg-darkBg-elevated hover:bg-tealAccent-subtle/40 border border-borderMuted hover:border-tealAccent/30 transition-all text-left flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-tealAccent-subtle border border-tealAccent/30 flex items-center justify-center text-tealAccent shrink-0 group-hover:scale-105 transition-transform">
                <Bot className="w-4 h-4 text-tealAccent" />
              </div>
              <div>
                <h3 className="text-xs font-bold text-textPrimary group-hover:text-tealAccent transition-colors">
                  AI Career Mentor
                </h3>
                <p className="text-[10px] text-textSecondary leading-tight mt-0.5">
                  Personalised guidance for your next step.
                </p>
              </div>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-textMuted group-hover:text-tealAccent group-hover:translate-x-0.5 transition-all shrink-0" />
          </button>
        </div>

      </div>
    </div>
  );
};
