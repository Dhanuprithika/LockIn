import React from 'react';
import { X, CheckCircle2, ChevronRight, Lock, Wrench, BookOpen, Layers, TrendingUp } from 'lucide-react';
import { CareerRole } from '../../types/careerDiscovery';

interface CareerDetailsModalProps {
  career: CareerRole;
  isCurrentlySelected?: boolean;
  onClose: () => void;
  onSelectCareer: (career: CareerRole) => void;
}

export const CareerDetailsModal: React.FC<CareerDetailsModalProps> = ({
  career,
  isCurrentlySelected,
  onClose,
  onSelectCareer,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-darkBg-card rounded-2xl border border-borderMuted shadow-2xl overflow-hidden flex flex-col">
        
        {/* Modal Header */}
        <div className="px-6 py-4.5 border-b border-borderMuted flex items-center justify-between bg-darkBg-sidebar">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold tracking-wider text-tealAccent uppercase">
                {career.domain}
              </span>
              {career.isMvpSupported ? (
                <span className="text-[10px] font-semibold text-tealAccent bg-tealAccent-subtle/80 px-2 py-0.5 rounded border border-tealAccent/20">
                  Fully Supported MVP
                </span>
              ) : (
                <span className="text-[10px] font-semibold text-textMuted bg-darkBg-card px-2 py-0.5 rounded border border-borderMuted">
                  Future Expansion Domain
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-textPrimary tracking-tight mt-1">
              {career.title}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-textMuted hover:text-textPrimary hover:bg-darkBg-elevated border border-transparent hover:border-borderMuted transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 text-xs text-textSecondary">
          {career.isMvpSupported ? (
            <>
              {/* 1. Overview */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary mb-1.5 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-tealAccent" /> Overview
                </h3>
                <p className="leading-relaxed bg-darkBg-elevated/50 p-3.5 rounded-xl border border-borderMuted/60 text-textSecondary">
                  {career.overview}
                </p>
              </div>

              {/* 2. Responsibilities */}
              {career.responsibilities && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary mb-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-tealAccent" /> Typical Responsibilities
                  </h3>
                  <ul className="space-y-1.5">
                    {career.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2 bg-darkBg-elevated/30 p-2 rounded-lg border border-borderMuted/40">
                        <span className="w-1.5 h-1.5 rounded-full bg-tealAccent mt-1.5 shrink-0"></span>
                        <span className="leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 3. Technical & Soft Skills Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {career.technicalSkills && (
                  <div className="p-3.5 rounded-xl bg-darkBg-elevated/50 border border-borderMuted/60">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary mb-2">
                      Technical Skills
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {career.technicalSkills.map((sk, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-darkBg-card border border-borderMuted text-textPrimary text-[11px]">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {career.softSkills && (
                  <div className="p-3.5 rounded-xl bg-darkBg-elevated/50 border border-borderMuted/60">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary mb-2">
                      Soft Skills
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {career.softSkills.map((sk, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded bg-darkBg-card border border-borderMuted text-textSecondary text-[11px]">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 4. Tools & Technologies */}
              {career.toolsAndTech && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary mb-2 flex items-center gap-1.5">
                    <Wrench className="w-3.5 h-3.5 text-tealAccent" /> Tools & Technologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {career.toolsAndTech.map((tool, idx) => (
                      <span key={idx} className="px-2.5 py-1 rounded-lg bg-tealAccent-subtle/50 border border-tealAccent/20 text-tealAccent font-semibold text-[11px]">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. Career Progression */}
              {career.careerProgression && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary mb-2 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-tealAccent" /> Career Progression Opportunities
                  </h3>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    {career.careerProgression.map((stage, idx) => (
                      <React.Fragment key={idx}>
                        <div className="flex-1 p-2.5 rounded-lg bg-darkBg-elevated text-center border border-borderMuted">
                          <span className="text-[10px] text-textMuted block">Stage {idx + 1}</span>
                          <span className="font-semibold text-textPrimary mt-0.5 block">{stage}</span>
                        </div>
                        {idx < career.careerProgression!.length - 1 && (
                          <ChevronRight className="hidden sm:block w-4 h-4 text-textMuted shrink-0 self-center" />
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}

              {/* 6. Example Projects */}
              {career.exampleProjects && (
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-textPrimary mb-2 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-tealAccent" /> Example Practical Projects
                  </h3>
                  <div className="space-y-1.5">
                    {career.exampleProjects.map((proj, idx) => (
                      <div key={idx} className="p-2.5 rounded-lg bg-darkBg-elevated border border-borderMuted text-textPrimary font-medium">
                        • {proj}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            /* Non-MVP Domain Notice */
            <div className="py-10 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-darkBg-elevated border border-borderMuted flex items-center justify-center mx-auto text-textMuted">
                <Lock className="w-6 h-6" />
              </div>
              <div className="max-w-md mx-auto space-y-1.5">
                <h3 className="text-base font-bold text-textPrimary">
                  {career.title} ({career.domain})
                </h3>
                <p className="text-xs text-textSecondary leading-relaxed">
                  {career.shortDescription}
                </p>
                <div className="p-4 rounded-xl bg-darkBg-elevated border border-borderMuted/80 text-[11px] text-textMuted text-left mt-4 space-y-2">
                  <p className="font-semibold text-textPrimary">⚠️ Expansion Domain Status:</p>
                  <p>
                    Full career skill-gap analysis, adaptive milestones, and personalised project recommendations are currently implemented for <strong>Engineering & Technology</strong> tracks.
                  </p>
                  <p>
                    Detailed workflows for <strong>{career.domain}</strong> are part of the post-MVP roadmap.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer with "Choose This Career" CTA */}
        <div className="p-4 border-t border-borderMuted bg-darkBg-sidebar flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-medium text-textSecondary hover:text-textPrimary transition-colors"
          >
            Close
          </button>

          {career.isMvpSupported ? (
            <button
              onClick={() => onSelectCareer(career)}
              className="px-5 py-2.5 rounded-xl text-xs font-bold bg-tealAccent hover:bg-tealAccent-hover text-darkBg-main transition-colors flex items-center gap-2 shadow-lg shadow-tealAccent/10"
            >
              <span>{isCurrentlySelected ? 'Current Target Career' : 'Choose This Career'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <span className="text-[11px] text-textMuted italic">
              Selection available in future updates
            </span>
          )}
        </div>

      </div>
    </div>
  );
};
