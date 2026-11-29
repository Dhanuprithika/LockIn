import React from 'react';
import { FolderGit2, ArrowRight, Layers, Target } from 'lucide-react';

interface ActiveProjectCardProps {
  onNavigateHub?: () => void;
}

export const ActiveProjectCard: React.FC<ActiveProjectCardProps> = ({ onNavigateHub }) => {
  return (
    <div className="bg-darkBg-card rounded-xl p-5 border border-borderMuted">
      {/* Header */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          <FolderGit2 className="w-4 h-4 text-tealAccent" />
          <h2 className="text-sm font-bold text-textPrimary tracking-tight">
            Active Project
          </h2>
        </div>
        <button
          onClick={onNavigateHub}
          className="text-xs font-medium text-tealAccent hover:underline flex items-center gap-1 transition-colors"
        >
          <span>Project Hub</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Project Content Box */}
      <div className="p-4 rounded-lg bg-darkBg-elevated border border-borderMuted/80 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-textPrimary">
            AI Documentation Assistant
          </h3>
          <span className="text-[10px] font-semibold text-tealAccent bg-tealAccent-subtle/80 px-2 py-0.5 rounded border border-tealAccent/20">
            Active
          </span>
        </div>

        {/* Technologies */}
        <div className="flex items-center gap-2">
          <Layers className="w-3.5 h-3.5 text-textMuted shrink-0" />
          <span className="text-[11px] text-textMuted">Technologies:</span>
          <div className="flex gap-1.5">
            <span className="text-[10px] font-medium bg-darkBg-card px-2 py-0.5 rounded border border-borderMuted text-textSecondary">
              React
            </span>
            <span className="text-[10px] font-medium bg-darkBg-card px-2 py-0.5 rounded border border-borderMuted text-textSecondary">
              FastAPI
            </span>
          </div>
        </div>

        {/* Next Checkpoint */}
        <div className="flex items-center gap-2 pt-2 border-t border-borderMuted/60 text-xs">
          <Target className="w-3.5 h-3.5 text-tealAccent shrink-0" />
          <span className="text-[11px] text-textMuted">Next Checkpoint:</span>
          <span className="text-[11px] font-semibold text-textPrimary">
            API Integration
          </span>
        </div>
      </div>
    </div>
  );
};
