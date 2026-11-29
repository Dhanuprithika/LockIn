import React from 'react';
import { ArrowUpRight, TrendingUp, Award, AlertCircle } from 'lucide-react';
import { AssessmentSummaryData } from '../../types/dashboard';
import { CircularProgress } from '../common/CircularProgress';

interface AssessmentSummaryProps {
  assessment: AssessmentSummaryData;
  onNavigateAssessment?: () => void;
}

export const AssessmentSummary: React.FC<AssessmentSummaryProps> = ({
  assessment,
  onNavigateAssessment
}) => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-cardBorder shadow-card">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-base font-bold text-navy tracking-tight">Skill Assessment</h2>
          <p className="text-xs text-navy-muted">Latest diagnostic evaluation</p>
        </div>
        <button
          onClick={onNavigateAssessment}
          className="text-xs font-semibold text-primary hover:text-primary-hover flex items-center gap-1 transition-colors"
        >
          <span>Take Test</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Main Score Comparison Row */}
      <div className="flex items-center justify-around p-3.5 rounded-xl bg-gray-50/70 border border-cardBorder mb-4">
        {/* Circular Indicator for Latest Assessment */}
        <CircularProgress
          percentage={assessment.latestScore}
          size={78}
          strokeWidth={7}
          color="#7566E8"
          trackColor="#EAE7FB"
          sublabel="Score"
        />

        {/* Delta and Previous Details */}
        <div className="space-y-1.5 text-left">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-mutedGreen">
            <TrendingUp className="w-4 h-4" />
            <span>+{assessment.delta}% vs Previous</span>
          </div>
          <p className="text-xs text-navy-muted">
            Prior score: <span className="font-semibold text-navy">{assessment.previousScore}%</span>
          </p>
          <span className="inline-block text-[10px] text-navy-muted">
            Assessed {assessment.lastAssessedDate}
          </span>
        </div>
      </div>

      {/* Breakdown: Strongest & Area for Improvement */}
      <div className="space-y-2.5">
        
        {/* Strongest Skill */}
        <div className="p-3 rounded-xl bg-mutedGreen-light/50 border border-mutedGreen/20 flex items-start justify-between gap-2">
          <div className="flex items-start gap-2">
            <div className="p-1 rounded bg-mutedGreen-light text-mutedGreen-dark mt-0.5">
              <Award className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-mutedGreen-dark block">
                Strongest Skill
              </span>
              <p className="text-xs font-bold text-navy mt-0.5">
                {assessment.strongestSkill.name}
              </p>
            </div>
          </div>
          <span className="text-xs font-extrabold text-mutedGreen-dark bg-white px-2 py-0.5 rounded-md shadow-xs">
            {assessment.strongestSkill.score}%
          </span>
        </div>

        {/* Skill Requiring Improvement */}
        <div className="p-3 rounded-xl bg-amber-50/60 border border-amber-200/60 flex items-start justify-between gap-2">
          <div className="flex items-start gap-2">
            <div className="p-1 rounded bg-amber-100 text-amber-700 mt-0.5">
              <AlertCircle className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-amber-700 block">
                Priority Improvement
              </span>
              <p className="text-xs font-bold text-navy mt-0.5">
                {assessment.improvementSkill.name}
              </p>
            </div>
          </div>
          <span className="text-xs font-extrabold text-amber-700 bg-white px-2 py-0.5 rounded-md shadow-xs">
            {assessment.improvementSkill.score}%
          </span>
        </div>

      </div>

      {/* Action CTA */}
      <button
        onClick={onNavigateAssessment}
        className="mt-4 w-full py-2 px-3 text-xs font-semibold text-center text-navy bg-gray-50 hover:bg-gray-100 rounded-xl border border-cardBorder transition-colors flex items-center justify-center gap-1.5"
      >
        <span>View Detailed Gap Analysis</span>
        <ArrowUpRight className="w-3.5 h-3.5 text-navy-muted" />
      </button>

    </div>
  );
};
