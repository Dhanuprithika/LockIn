import React from 'react';
import { Check, ArrowRight, Play } from 'lucide-react';

interface RoadmapPreviewProps {
  onViewFullRoadmap?: () => void;
}

export const RoadmapPreview: React.FC<RoadmapPreviewProps> = ({ onViewFullRoadmap }) => {
  const milestones = [
    {
      id: 'm-1',
      title: 'Frontend Fundamentals',
      status: 'completed',
      description: 'Component lifecycles, state management, and responsive UI systems.',
    },
    {
      id: 'm-2',
      title: 'Backend Development',
      status: 'in-progress',
      description: 'RESTful endpoints, database schemas, authentication & async services.',
      progress: 65,
    },
    {
      id: 'm-3',
      title: 'AI Integration',
      status: 'upcoming',
      description: 'Vector search, LLM orchestration, prompt engineering & RAG workflows.',
    },
  ];

  return (
    <div className="bg-darkBg-card rounded-xl p-4 sm:p-4.5 border border-borderMuted">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-xs sm:text-sm font-bold text-textPrimary tracking-tight">
            Learning Roadmap
          </h2>
          <p className="text-[10px] text-textMuted">
            Vertical milestone progression
          </p>
        </div>
        <button
          onClick={onViewFullRoadmap}
          className="text-[11px] font-medium text-tealAccent hover:underline flex items-center gap-1 transition-colors"
        >
          <span>View Full Roadmap</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Vertical Milestone Journey */}
      <div className="relative pl-5 space-y-3.5 before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-borderMuted">
        {milestones.map((m) => {
          const isCompleted = m.status === 'completed';
          const isInProgress = m.status === 'in-progress';

          return (
            <div key={m.id} className="relative">
              {/* Milestone Indicator */}
              <div
                className={`absolute -left-[20px] top-0.5 w-4.5 h-4.5 rounded-full flex items-center justify-center text-[9px] font-bold z-10 transition-colors ${
                  isCompleted
                    ? 'bg-tealAccent text-darkBg-main'
                    : isInProgress
                    ? 'bg-tealAccent text-darkBg-main ring-3 ring-tealAccent-subtle'
                    : 'bg-darkBg-elevated text-textMuted border border-borderMuted'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                ) : isInProgress ? (
                  <Play className="w-2 h-2 fill-current ml-0.5" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-textMuted"></span>
                )}
              </div>

              {/* Milestone Row */}
              <div
                className={`p-2.5 sm:p-3 rounded-lg border transition-colors ${
                  isInProgress
                    ? 'bg-darkBg-elevated border-tealAccent/30'
                    : 'bg-darkBg-elevated/40 border-borderMuted/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h3
                    className={`text-xs font-semibold ${
                      isInProgress ? 'text-tealAccent' : 'text-textPrimary'
                    }`}
                  >
                    {m.title}
                  </h3>
                  <span
                    className={`text-[9px] font-medium px-1.5 py-0.5 rounded ${
                      isCompleted
                        ? 'bg-tealAccent-subtle text-tealAccent border border-tealAccent/20'
                        : isInProgress
                        ? 'bg-tealAccent text-darkBg-main font-bold'
                        : 'bg-darkBg-card text-textMuted border border-borderMuted'
                    }`}
                  >
                    {isCompleted
                      ? 'Completed'
                      : isInProgress
                      ? 'In Progress'
                      : 'Upcoming'}
                  </span>
                </div>

                <p className="text-[11px] text-textSecondary mt-0.5 leading-relaxed">
                  {m.description}
                </p>

                {/* In Progress Bar */}
                {isInProgress && m.progress && (
                  <div className="mt-2 pt-2 border-t border-borderMuted/80">
                    <div className="flex justify-between items-center text-[10px] mb-1">
                      <span className="text-textSecondary">Current Milestone Progress</span>
                      <span className="text-tealAccent font-bold">{m.progress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-darkBg-card rounded-full overflow-hidden border border-borderMuted">
                      <div
                        className="h-full bg-tealAccent rounded-full"
                        style={{ width: `${m.progress}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
