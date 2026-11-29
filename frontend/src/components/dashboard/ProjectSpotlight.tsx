import React from 'react';
import { ArrowUpRight, FolderGit2, Calendar, Target, CheckCircle } from 'lucide-react';
import { ActiveProject } from '../../types/dashboard';

interface ProjectSpotlightProps {
  project: ActiveProject;
  onNavigateHub?: () => void;
}

export const ProjectSpotlight: React.FC<ProjectSpotlightProps> = ({ project, onNavigateHub }) => {
  const getDifficultyBadge = (diff: ActiveProject['difficulty']) => {
    switch (diff) {
      case 'Beginner':
        return 'bg-mutedGreen-light text-mutedGreen-dark border-mutedGreen/20';
      case 'Intermediate':
        return 'bg-primary-light text-primary border-primary/20';
      case 'Advanced':
        return 'bg-amber-100 text-amber-800 border-amber-200';
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-cardBorder shadow-card">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <FolderGit2 className="w-4 h-4 text-primary" />
          <h2 className="text-base font-bold text-navy tracking-tight">Active Project — Spotlight</h2>
        </div>
        <button
          onClick={onNavigateHub}
          className="text-xs font-semibold text-primary hover:text-primary-hover flex items-center gap-1 transition-colors"
        >
          <span>Project Hub</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Project Card */}
      <div className="p-4 rounded-xl border border-cardBorder bg-gray-50/40 space-y-4">
        
        {/* Title and tags */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${getDifficultyBadge(project.difficulty)}`}>
                {project.difficulty}
              </span>
              <span className="text-[11px] font-medium text-navy-muted">
                Status: <strong className="text-navy">{project.status}</strong>
              </span>
            </div>
            <h3 className="text-sm font-bold text-navy">
              {project.title}
            </h3>
          </div>

          <div className="flex items-center gap-1 text-xs text-navy-muted font-medium">
            <Calendar className="w-3.5 h-3.5 text-navy-muted" />
            <span>Target: {project.targetCompletionDate}</span>
          </div>
        </div>

        {/* Tech Stack Badges */}
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-0.5 rounded-md text-[11px] font-medium bg-white border border-cardBorder text-navy shadow-2xs"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Next Checkpoint Highlight */}
        <div className="p-3 rounded-lg bg-white border border-cardBorder/80 text-xs">
          <div className="flex items-start gap-2">
            <Target className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
            <div className="flex-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-navy-muted block">
                Next Checkpoint
              </span>
              <p className="font-semibold text-navy mt-0.5">
                {project.nextCheckpoint}
              </p>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div>
          <div className="flex justify-between items-center text-xs mb-1">
            <span className="text-navy-muted font-medium">Project Completion</span>
            <span className="font-bold text-navy">{project.progressPercentage}%</span>
          </div>
          <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${project.progressPercentage}%` }}
            ></div>
          </div>
        </div>

        {/* CTA link to Project Hub */}
        <button
          onClick={onNavigateHub}
          className="w-full py-2 px-3 text-xs font-semibold text-primary bg-primary-light hover:bg-primary-subtle rounded-xl border border-primary/20 transition-colors flex items-center justify-center gap-1.5"
        >
          <CheckCircle className="w-3.5 h-3.5" />
          <span>Open Project Workspace</span>
        </button>

      </div>

    </div>
  );
};
