import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { StatCard } from '../components/StatCard';
import { TaskRow } from '../components/TaskRow';
import { SkillChip } from '../components/SkillChip';

export const Home = () => {
  const navigate = useNavigate();
  const {
    profile,
    targetRole,
    timelineWeeks,
    completedTasks = [],
    streak,
    roadmap,
    currentMilestone,
    toggleTask,
    skillScores = [],
    insight,
    setCurrentPage
  } = useApp();

  useEffect(() => {
    setCurrentPage('/home');
  }, [setCurrentPage]);

  // Current milestone tasks
  const activeMilestone = roadmap?.milestones?.find((m) => m.number === currentMilestone) || roadmap?.milestones?.[0];
  const pendingTasks = activeMilestone?.tasks
    ?.filter((t) => !completedTasks.includes(t.id))
    ?.slice(0, 3) || [];

  const firstName = profile?.name ? profile.name.split(' ')[0] : 'there';

  return (
    <div className="space-y-6">
      {/* PageHeader: title "Hi, {name}" subtitle "Here's where you stand." */}
      <PageHeader
        title={`Hi, ${firstName}`}
        subtitle="Here's where you stand."
      />

      {/* ROW 1: 4 StatCards in 4-column grid (2x2 on mobile) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          label="Target role"
          value={targetRole || 'Not chosen'}
          isKey={true}
          onClick={() => navigate('/careers')}
        />
        <StatCard
          label="Current week"
          value={roadmap ? `Week ${currentMilestone * 3} of ${timelineWeeks}` : '-'}
        />
        <StatCard
          label="Tasks done"
          value={String(completedTasks.length)}
        />
        <StatCard
          label="Streak"
          value={`${streak} days`}
        />
      </div>

      {/* ROW 2: Two cards, 50/50 (stack on mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
        
        {/* LEFT card: Next up */}
        <div className="bg-card border border-border rounded-card p-6 flex flex-col justify-between min-h-[220px]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-muted font-medium uppercase tracking-wider block">
                Next up
              </span>
              {roadmap && (
                <button
                  onClick={() => navigate('/roadmap')}
                  className="text-xs text-teal hover:underline font-semibold"
                >
                  View roadmap
                </button>
              )}
            </div>

            {pendingTasks.length > 0 ? (
              <div className="space-y-2.5">
                {pendingTasks.map((task) => (
                  <TaskRow
                    key={task.id}
                    id={task.id}
                    title={task.title}
                    hours={task.hours}
                    completed={false}
                    onToggle={toggleTask}
                  />
                ))}
              </div>
            ) : (
              <div className="py-6 text-center space-y-3">
                <p className="text-xs text-muted">
                  {roadmap ? 'All current milestone tasks complete!' : 'No tasks yet.'}
                </p>
                {!roadmap && (
                  <button
                    onClick={() => navigate('/assessment')}
                    className="h-10 px-4 rounded-btn border border-border hover:border-teal text-text hover:text-teal font-semibold text-xs transition-colors"
                  >
                    Take the assessment
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT card: Skills */}
        <div className="bg-card border border-border rounded-card p-6 flex flex-col justify-between min-h-[220px]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-muted font-medium uppercase tracking-wider block">
                Skills
              </span>
              {skillScores.length > 0 && (
                <button
                  onClick={() => navigate('/assessment')}
                  className="text-xs text-teal hover:underline font-semibold"
                >
                  Report
                </button>
              )}
            </div>

            {skillScores.length > 0 ? (
              <div className="flex flex-wrap gap-2 pt-1">
                {skillScores.map((s, idx) => (
                  <SkillChip key={idx} name={s.skill} status={s.status} />
                ))}
              </div>
            ) : (
              <div className="py-8 text-center space-y-2">
                <p className="text-xs text-muted">Take the assessment to see your skills.</p>
                <button
                  onClick={() => navigate('/assessment')}
                  className="text-xs text-teal hover:underline font-semibold block mx-auto"
                >
                  Start assessment →
                </button>
              </div>
            )}
          </div>
        </div>

      </div>

      {/* ROW 3: One full-width slim card, no title */}
      <div className="bg-card border border-border rounded-card p-4 sm:p-5 flex items-center gap-3">
        <Sparkles className="w-5 h-5 text-teal shrink-0" />
        <p className="text-xs sm:text-sm text-text font-medium leading-relaxed">
          {insight || 'Your first insight appears after your assessment.'}
        </p>
      </div>

    </div>
  );
};
