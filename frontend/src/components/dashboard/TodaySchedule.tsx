import React from 'react';
import { Calendar, CheckCircle2, Circle, BookOpen, FileCheck, Layers } from 'lucide-react';
import { ScheduleItem } from '../../types/dashboard';

interface TodayScheduleProps {
  schedule: ScheduleItem[];
  onToggleTask?: (id: string) => void;
}

export const TodaySchedule: React.FC<TodayScheduleProps> = ({ schedule, onToggleTask }) => {
  const getTypeBadge = (type: ScheduleItem['type']) => {
    switch (type) {
      case 'learning':
        return {
          icon: <BookOpen className="w-3 h-3" />,
          label: 'Learning',
          color: 'bg-primary-light text-primary border-primary/20'
        };
      case 'assessment':
        return {
          icon: <FileCheck className="w-3 h-3" />,
          label: 'Assessment',
          color: 'bg-amber-50 text-amber-700 border-amber-200'
        };
      case 'project':
        return {
          icon: <Layers className="w-3 h-3" />,
          label: 'Project',
          color: 'bg-mutedGreen-light text-mutedGreen-dark border-mutedGreen/20'
        };
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-cardBorder shadow-card">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-primary" />
          <h2 className="text-base font-bold text-navy tracking-tight">Today's Schedule</h2>
        </div>
        <span className="text-[11px] font-semibold text-navy-muted bg-gray-100 px-2.5 py-0.5 rounded-full">
          {schedule.filter(s => s.completed).length} of {schedule.length} done
        </span>
      </div>

      {/* Schedule Items List */}
      <div className="space-y-2.5">
        {schedule.map((item) => {
          const typeBadge = getTypeBadge(item.type);

          return (
            <div
              key={item.id}
              onClick={() => onToggleTask?.(item.id)}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                item.completed
                  ? 'bg-gray-50/70 border-cardBorder opacity-75'
                  : 'bg-white border-cardBorder hover:border-primary/40 hover:shadow-xs'
              }`}
            >
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="text-navy-muted hover:text-primary transition-colors focus:outline-none"
                  aria-label={item.completed ? 'Mark uncompleted' : 'Mark completed'}
                >
                  {item.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-mutedGreen fill-mutedGreen-light" />
                  ) : (
                    <Circle className="w-5 h-5 text-gray-300 hover:text-primary" />
                  )}
                </button>

                <div>
                  <p
                    className={`text-xs font-semibold leading-tight ${
                      item.completed ? 'text-navy-muted line-through' : 'text-navy'
                    }`}
                  >
                    {item.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1 text-[11px] text-navy-muted">
                    <span>{item.time}</span>
                    <span>•</span>
                    <span>{item.duration}</span>
                  </div>
                </div>
              </div>

              <div
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold border ${typeBadge.color}`}
              >
                {typeBadge.icon}
                <span>{typeBadge.label}</span>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
