import React from 'react';
import { Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { CareerRecommendation } from '../../types/careerDiscovery';

interface CareerRecommendationsSectionProps {
  recommendations: CareerRecommendation[];
  onExploreCareer: (careerId: string) => void;
}

export const CareerRecommendationsSection: React.FC<CareerRecommendationsSectionProps> = ({
  recommendations,
  onExploreCareer,
}) => {
  return (
    <div className="bg-darkBg-card rounded-xl p-5 border border-borderMuted">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-tealAccent-subtle border border-tealAccent/30 flex items-center justify-center text-tealAccent">
            <Sparkles className="w-3.5 h-3.5 text-tealAccent" />
          </div>
          <div>
            <h2 className="text-sm font-bold text-textPrimary tracking-tight">
              AI-Powered Career Recommendations
            </h2>
            <p className="text-[11px] text-textMuted">
              Generated from your declared skills, assessment benchmarks, and interests
            </p>
          </div>
        </div>
        <span className="text-[10px] font-semibold text-tealAccent bg-tealAccent-subtle/70 px-2 py-0.5 rounded border border-tealAccent/20">
          Personalised
        </span>
      </div>

      {/* Recommendations Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {recommendations.map((rec) => (
          <div
            key={rec.careerId}
            className="p-4 rounded-xl bg-darkBg-elevated border border-borderMuted/80 flex flex-col justify-between hover:border-tealAccent/40 transition-colors"
          >
            <div>
              {/* Match Header */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold text-tealAccent bg-tealAccent-subtle px-2 py-0.5 rounded">
                  {rec.matchScore}% Match
                </span>
                <span className="text-[10px] text-textMuted uppercase font-semibold">
                  Engineering Track
                </span>
              </div>

              {/* Title */}
              <h3 className="text-sm font-bold text-textPrimary">
                {rec.careerTitle}
              </h3>

              {/* AI Reasoning */}
              <p className="text-[11px] text-textSecondary mt-2 leading-relaxed bg-darkBg-main/60 p-2.5 rounded-lg border border-borderMuted/40">
                {rec.reasoning}
              </p>

              {/* Existing Strengths */}
              <div className="mt-3 space-y-1">
                <span className="text-[10px] uppercase font-bold text-tealAccent tracking-wider block">
                  Relevant Existing Skills
                </span>
                <div className="flex flex-wrap gap-1">
                  {rec.relevantExistingSkills.map((sk, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-[10px] text-textPrimary bg-darkBg-card px-1.5 py-0.5 rounded border border-borderMuted"
                    >
                      <CheckCircle2 className="w-2.5 h-2.5 text-tealAccent" />
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              {/* Growth Areas */}
              <div className="mt-2.5 space-y-1">
                <span className="text-[10px] uppercase font-bold text-textMuted tracking-wider block">
                  Skills to Develop
                </span>
                <p className="text-[11px] text-textSecondary">
                  {rec.skillsToDevelop.join(', ')}
                </p>
              </div>
            </div>

            {/* Action Button */}
            <button
              onClick={() => onExploreCareer(rec.careerId)}
              className="mt-4 w-full py-2 px-3 text-xs font-semibold text-tealAccent bg-tealAccent-subtle/50 hover:bg-tealAccent-subtle rounded-lg border border-tealAccent/20 transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Explore Career Profile</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
