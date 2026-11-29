import React from 'react';
import { ArrowRight, Lock, CheckCircle2 } from 'lucide-react';
import { CareerRole } from '../../types/careerDiscovery';

interface CareerCardProps {
  career: CareerRole;
  isSelected?: boolean;
  onViewDetails: (career: CareerRole) => void;
}

export const CareerCard: React.FC<CareerCardProps> = ({
  career,
  isSelected,
  onViewDetails,
}) => {
  return (
    <div
      className={`p-4 rounded-xl border transition-all flex flex-col justify-between ${
        isSelected
          ? 'bg-darkBg-elevated border-tealAccent shadow-lg shadow-tealAccent/5'
          : 'bg-darkBg-card hover:bg-darkBg-elevated/70 border-borderMuted hover:border-borderMuted/90'
      }`}
    >
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[10px] font-semibold tracking-wide text-textMuted uppercase">
            {career.domain}
          </span>
          {career.isMvpSupported ? (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-tealAccent bg-tealAccent-subtle/70 px-2 py-0.5 rounded border border-tealAccent/20">
              <CheckCircle2 className="w-2.5 h-2.5" /> Full Roadmap
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-textMuted bg-darkBg-elevated px-2 py-0.5 rounded border border-borderMuted">
              <Lock className="w-2.5 h-2.5" /> Coming Soon
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-sm font-bold text-textPrimary tracking-tight">
          {career.title}
        </h3>

        {/* Description */}
        <p className="text-xs text-textSecondary mt-1.5 line-clamp-2 leading-relaxed">
          {career.shortDescription}
        </p>

        {/* Skill Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {career.skillTags.slice(0, 4).map((tag, idx) => (
            <span
              key={idx}
              className="text-[10px] font-medium px-2 py-0.5 rounded bg-darkBg-main text-textSecondary border border-borderMuted/80"
            >
              {tag}
            </span>
          ))}
          {career.skillTags.length > 4 && (
            <span className="text-[10px] text-textMuted self-center">
              +{career.skillTags.length - 4}
            </span>
          )}
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-4 pt-3 border-t border-borderMuted/60 flex items-center justify-between">
        <span className="text-[11px] text-textMuted font-medium">
          {career.isMvpSupported ? 'Interactive Analysis' : 'Catalogue Preview'}
        </span>
        <button
          onClick={() => onViewDetails(career)}
          className="text-xs font-semibold text-tealAccent hover:underline flex items-center gap-1 transition-colors"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
