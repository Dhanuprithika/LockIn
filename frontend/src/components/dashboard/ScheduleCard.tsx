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
    <div className="bg-darkBg-card rounded-xl p-5 border border-borderMuted">
      {/* Header */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-tealAccent" />
          <h2 className="text-sm font-bold text-textPrimary tracking-tight">
            Today's Schedule
          </h2>
        </div>
        <button
          onClick={onViewSchedule}
          className="text-xs font-medium text-tealAccent hover:underline flex items-center gap-1 transition-colors"
        >
          <span>View Schedule</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Schedule Items */}
      <div className="space-y-2">
        {scheduleItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-2.5 rounded-lg bg-darkBg-elevated/70 border border-borderMuted/60 flex items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[11px] font-semibold text-tealAccent bg-darkBg-card px-2 py-0.5 rounded border border-borderMuted shrink-0">
                  {item.time}
                </span>
                <span className="font-medium text-textPrimary leading-snug">
                  <span className="text-textSecondary">{item.type}:</span> {item.title}
                </span>
              </div>
              <Icon className="w-3.5 h-3.5 text-textMuted shrink-0" />
            </div>
          );
        })}
      </div>
    </div>
  );
};
