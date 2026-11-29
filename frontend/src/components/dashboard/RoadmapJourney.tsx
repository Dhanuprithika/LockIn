import React from 'react';
import { Check, ArrowRight, Play, Sparkles, MapPin } from 'lucide-react';
import { Milestone } from '../../types/dashboard';

interface RoadmapJourneyProps {
  milestones: Milestone[];
  onViewAllRoadmap?: () => void;
}

export const RoadmapJourney: React.FC<RoadmapJourneyProps> = ({ milestones, onViewAllRoadmap }) => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-cardBorder shadow-card">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary"></div>
            <h2 className="text-lg font-bold text-navy tracking-tight">Adaptive Learning Roadmap</h2>
          </div>
          <p className="text-xs text-navy-muted mt-0.5">
            Your personalised milestone progression tailored to your target career pace
          </p>
        </div>
        <button
          onClick={onViewAllRoadmap}
          className="text-xs font-semibold text-primary hover:text-primary-hover flex items-center gap-1 transition-colors"
        >
          <span>Full Roadmap</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Vertical Milestone Journey */}
      <div className="relative pl-6 sm:pl-8 space-y-7 before:absolute before:left-[17px] sm:before:left-[21px] before:top-3 before:bottom-3 before:w-[2px] before:bg-cardBorder">
        {milestones.map((milestone) => {
          const isCompleted = milestone.status === 'completed';
          const isActive = milestone.status === 'active';
          const isUpcoming = milestone.status === 'upcoming';

          return (
            <div key={milestone.id} className="relative group">
              
              {/* Vertical Step Marker */}
              <div
                className={`absolute -left-[27px] sm:-left-[31px] top-1 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200 z-10 ${
                  isCompleted
                    ? 'bg-mutedGreen text-white ring-4 ring-mutedGreen-light'
                    : isActive
                    ? 'bg-primary text-white ring-4 ring-primary-light shadow-sm'
                    : 'bg-white text-navy-muted border-2 border-gray-300'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4 stroke-[2.5]" />
                ) : isActive ? (
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                ) : (
                  <span>{milestone.number}</span>
                )}
              </div>

              {/* Milestone Content Card */}
              <div
                className={`p-4 rounded-xl border transition-all duration-200 ${
                  isActive
                    ? 'bg-primary-subtle/40 border-primary/30 shadow-sm'
                    : isCompleted
                    ? 'bg-gray-50/60 border-cardBorder'
                    : 'bg-white border-cardBorder opacity-75'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold text-navy-muted uppercase tracking-wider">
                      Milestone {milestone.number}
                    </span>
                    {isActive && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-primary text-white">
                        <Sparkles className="w-2.5 h-2.5" /> In Progress
                      </span>
                    )}
                    {isCompleted && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-mutedGreen-light text-mutedGreen-dark">
                        Completed
                      </span>
                    )}
                    {isUpcoming && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-500">
                        Upcoming
                      </span>
                    )}
                  </div>

                  {milestone.estimatedHours && (
                    <span className="text-[11px] text-navy-muted font-medium">
                      ~{milestone.estimatedHours} hrs est.
                    </span>
                  )}
                </div>

                <h3 className={`text-sm font-bold mt-1.5 ${isActive ? 'text-primary' : 'text-navy'}`}>
                  {milestone.title}
                </h3>
                <p className="text-xs text-navy-muted mt-1 leading-relaxed">
                  {milestone.description}
                </p>

                {/* Specific active state highlights */}
                {isActive && (
                  <div className="mt-4 pt-3 border-t border-primary/20 space-y-3">
                    {/* Active milestone percentage */}
                    <div>
                      <div className="flex justify-between items-center text-xs mb-1.5">
                        <span className="font-semibold text-navy">Milestone Completion</span>
                        <span className="font-bold text-primary">{milestone.completionPercentage}%</span>
                      </div>
                      <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-primary/20">
                        <div
                          className="h-full bg-primary rounded-full transition-all duration-500"
                          style={{ width: `${milestone.completionPercentage}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Next Recommended Learning Activity */}
                    {milestone.nextRecommendedActivity && (
                      <div className="flex items-start gap-2.5 p-2.5 rounded-lg bg-white border border-primary/20 text-xs">
                        <div className="p-1 rounded bg-primary-light text-primary mt-0.5">
                          <MapPin className="w-3.5 h-3.5" />
                        </div>
                        <div className="flex-1">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-primary block">
                            Next Recommended Activity
                          </span>
                          <p className="font-semibold text-navy mt-0.5">
                            {milestone.nextRecommendedActivity}
                          </p>
                        </div>
                        <button className="self-center px-2.5 py-1 text-xs font-semibold text-white bg-primary hover:bg-primary-hover rounded-md transition-colors whitespace-nowrap">
                          Continue
                        </button>
                      </div>
                    )}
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
