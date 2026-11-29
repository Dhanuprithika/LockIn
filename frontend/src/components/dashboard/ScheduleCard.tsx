import React from 'react';
import { Calendar, ArrowRight, BookOpen, FileCheck, Layers } from 'lucide-react';

interface ScheduleCardProps {
  onViewSchedule?: () => void;
}

export const ScheduleCard: React.FC<ScheduleCardProps> = ({ onViewSchedule }) => {
  const scheduleItems = [
    {
      time: '09:30',
      title: 'React hooks practice',
      type: 'Learning',
      icon: BookOpen,
    },
    {
      time: '11:15',
      title: 'Backend evaluation',
      type: 'Assessment',
      icon: FileCheck,
    },
    {
      time: '14:00',
      title: 'Build API endpoint',
      type: 'Project Work',
      icon: Layers,
    },
  ];

  return (
    <div className="bg-darkBg-card rounded-xl p-4 sm:p-4.5 border border-borderMuted">
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-tealAccent" />
          <h2 className="text-xs sm:text-sm font-bold text-textPrimary tracking-tight">
            Today's Schedule
          </h2>
        </div>
        <button
          onClick={onViewSchedule}
          className="text-[11px] font-medium text-tealAccent hover:underline flex items-center gap-1 transition-colors"
        >
          <span>View Schedule</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Schedule Items */}
      <div className="space-y-1.5">
        {scheduleItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-2 rounded-lg bg-darkBg-elevated/70 border border-borderMuted/60 flex items-center justify-between gap-2.5 text-xs"
            >
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] font-semibold text-tealAccent bg-darkBg-card px-1.5 py-0.5 rounded border border-borderMuted shrink-0">
                  {item.time}
                </span>
                <span className="font-medium text-textPrimary leading-tight">
                  <span className="text-textSecondary text-[11px]">{item.type}:</span> {item.title}
                </span>
              </div>
              <Icon className="w-3 h-3 text-textMuted shrink-0" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
