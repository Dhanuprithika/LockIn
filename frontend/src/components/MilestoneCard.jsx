import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import { TaskRow } from './TaskRow';
import { ProjectOption } from './ProjectOption';

/**
 * Reusable MilestoneCard:
 * Three states:
 * - COMPLETED: collapsed, teal check marker, shows "Weeks 1-3 - {focus}" and muted "Done".
 * - CURRENT: expanded, teal border, teal marker with soft glow, tasks, project selection, milestone check unlock.
 * - UPCOMING: collapsed, dimmed (50% opacity), grey marker, shows weeks and focus only.
 */
export const MilestoneCard = ({
  milestone,
  isCurrent,
  isCompleted,
  isUpcoming,
  completedTasks = [],
  onToggleTask,
  selectedProjectId,
  onSelectProject,
  onOpenCheckModal
}) => {
  const allTasksDone = milestone.tasks?.every((t) => completedTasks.includes(t.id));

  // State 1: COMPLETED
  if (isCompleted) {
    return (
      <div className="relative pl-8">
        <div className="absolute left-0 top-3 w-5 h-5 rounded-full bg-teal text-black flex items-center justify-center shrink-0 z-10">
          <Check className="w-3.5 h-3.5 stroke-[3]" />
        </div>
        <div className="bg-card border border-border rounded-card p-4 flex items-center justify-between">
          <div>
            <span className="text-xs text-muted font-medium block">
              {milestone.weeks}
            </span>
            <span className="text-sm font-bold text-text">
              {milestone.focus}
            </span>
          </div>
          <span className="text-xs text-muted font-semibold bg-border/50 px-2.5 py-1 rounded">
            Done
          </span>
        </div>
      </div>
    );
  }

  // State 2: UPCOMING
  if (isUpcoming) {
    return (
      <div className="relative pl-8 opacity-50">
        <div className="absolute left-0 top-3 w-5 h-5 rounded-full bg-border text-muted flex items-center justify-center shrink-0 z-10 text-[10px] font-bold">
          {milestone.number}
        </div>
        <div className="bg-card border border-border rounded-card p-4 flex items-center justify-between">
          <div>
            <span className="text-xs text-muted font-medium block">
              {milestone.weeks}
            </span>
            <span className="text-sm font-bold text-text">
              {milestone.focus}
            </span>
          </div>
          <span className="text-xs text-muted">Upcoming</span>
        </div>
      </div>
    );
  }

  // State 3: CURRENT (Expanded)
  return (
    <div className="relative pl-8">
      {/* Active Marker with soft glow */}
      <div className="absolute left-0 top-4 w-5 h-5 rounded-full bg-teal text-black flex items-center justify-center shrink-0 z-10 shadow-[0_0_12px_rgba(20,184,166,0.5)] text-[10px] font-bold">
        {milestone.number}
      </div>

      <div className="bg-card border border-teal rounded-card p-6 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <span className="text-xs text-muted font-medium block">
              {milestone.weeks}
            </span>
            <h3 className="text-xl font-bold text-text mt-0.5">
              {milestone.focus}
            </h3>
          </div>
          {milestone.isRecentlyUpdated && (
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-soft text-teal border border-teal/30">
              Updated
            </span>
          )}
        </div>

        {/* TASKS */}
        <div className="space-y-3">
          <span className="text-xs font-semibold text-muted uppercase tracking-wider block">
            Milestone Tasks ({milestone.tasks?.filter(t => completedTasks.includes(t.id)).length || 0}/{milestone.tasks?.length})
          </span>
          <div className="space-y-2">
            {milestone.tasks?.map((task) => (
              <TaskRow
                key={task.id}
                id={task.id}
                title={task.title}
                hours={task.hours}
                completed={completedTasks.includes(task.id)}
                onToggle={onToggleTask}
              />
            ))}
          </div>
        </div>

        <hr className="border-border" />

        {/* PICK YOUR PROJECT */}
        <div className="space-y-3">
          <span className="text-xs font-semibold text-muted uppercase tracking-wider block">
            Pick your project
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {milestone.projects?.map((proj) => (
              <ProjectOption
                key={proj.id}
                id={proj.id}
                title={proj.title}
                description={proj.description}
                level={proj.level}
                isSelected={selectedProjectId === proj.id}
                onSelect={(id) => onSelectProject(milestone.id, id)}
              />
            ))}
          </div>
        </div>

        {/* Bottom Milestone Check Button */}
        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            onClick={onOpenCheckModal}
            disabled={!allTasksDone}
            className={`h-[44px] px-6 rounded-btn font-bold text-xs transition-colors flex items-center justify-center gap-2 ${
              allTasksDone
                ? 'bg-teal text-black hover:bg-teal-hover cursor-pointer'
                : 'bg-border text-muted opacity-50 cursor-not-allowed'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Take milestone check (3 questions)</span>
          </button>

          {!allTasksDone && (
            <span className="text-xs text-muted">
              Finish all tasks to unlock.
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
