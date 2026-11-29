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
      description: 'Component lifecycles, state management, responsive UI with Tailwind.',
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
    <div className="bg-darkBg-card rounded-xl p-5 border border-borderMuted">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-sm font-bold text-textPrimary tracking-tight">
            Learning Roadmap
          </h2>
          <p className="text-[11px] text-textMuted">
            Vertical milestone progression
          </p>
        </div>
        <button
          onClick={onViewFullRoadmap}
          className="text-xs font-medium text-tealAccent hover:underline flex items-center gap-1 transition-colors"
        >
          <span>View Full Roadmap</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Vertical Milestone Journey */}
      <div className="relative pl-6 space-y-5 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-borderMuted">
        {milestones.map((m) => {
          const isCompleted = m.status === 'completed';
          const isInProgress = m.status === 'in-progress';

          return (
            <div key={m.id} className="relative">
              {/* Milestone Indicator */}
              <div
                className={`absolute -left-[23px] top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold z-10 transition-colors ${
                  isCompleted
                    ? 'bg-tealAccent text-darkBg-main'
                    : isInProgress
                    ? 'bg-tealAccent text-darkBg-main ring-4 ring-tealAccent-subtle'
                    : 'bg-darkBg-elevated text-textMuted border border-borderMuted'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-3 h-3 stroke-[3]" />
                ) : isInProgress ? (
                  <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
                ) : (
                  <span className="w-1.5 h-1.5 rounded-full bg-textMuted"></span>
                )}
              </div>

              {/* Milestone Card */}
              <div
                className={`p-3.5 rounded-lg border transition-colors ${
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
                    className={`text-[10px] font-medium px-2 py-0.5 rounded ${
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

                <p className="text-[11px] text-textSecondary mt-1 leading-relaxed">
                  {m.description}
                </p>

                {/* In Progress Bar */}
                {isInProgress && m.progress && (
                  <div className="mt-3 pt-2.5 border-t border-borderMuted/80">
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
