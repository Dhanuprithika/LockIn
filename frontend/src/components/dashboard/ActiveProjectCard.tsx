import React from 'react';
import { FolderGit2, ArrowRight, Layers, Target } from 'lucide-react';

interface ActiveProjectCardProps {
  onNavigateHub?: () => void;
}

export const ActiveProjectCard: React.FC<ActiveProjectCardProps> = ({ onNavigateHub }) => {
  return (
    <div className="bg-darkBg-card rounded-xl p-4 sm:p-4.5 border border-borderMuted">
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <FolderGit2 className="w-4 h-4 text-tealAccent" />
          <h2 className="text-xs sm:text-sm font-bold text-textPrimary tracking-tight">
            Active Project
          </h2>
        </div>
        <button
          onClick={onNavigateHub}
          className="text-[11px] font-medium text-tealAccent hover:underline flex items-center gap-1 transition-colors"
        >
          <span>Project Hub</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Simplified, unnested content treatment */}
      <div className="p-3 rounded-lg bg-darkBg-elevated border border-borderMuted/80 space-y-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-textPrimary">
            AI Documentation Assistant
          </h3>
          <span className="text-[9px] font-semibold text-tealAccent bg-tealAccent-subtle/80 px-2 py-0.5 rounded border border-tealAccent/20">
            Active
          </span>
        </div>

        {/* Technologies & Checkpoint in balanced row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-borderMuted/60 text-xs">
          <div className="flex items-center gap-1.5">
            <Layers className="w-3 h-3 text-textMuted shrink-0" />
            <span className="text-[10px] text-textMuted">Tech:</span>
            <span className="text-[10px] font-medium text-textSecondary bg-darkBg-card px-1.5 py-0.5 rounded border border-borderMuted">React</span>
            <span className="text-[10px] font-medium text-textSecondary bg-darkBg-card px-1.5 py-0.5 rounded border border-borderMuted">FastAPI</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Target className="w-3 h-3 text-tealAccent shrink-0" />
            <span className="text-[10px] text-textMuted">Checkpoint:</span>
            <span className="text-[10px] font-semibold text-textPrimary">API Integration</span>
          </div>
        </div>
      </div>
    </div>
  );
};
