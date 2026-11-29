import React from 'react';
import { Bot, ArrowRight, Lightbulb } from 'lucide-react';
import { MentorAdvice } from '../../types/dashboard';

interface CareerMentorCardProps {
  advice: MentorAdvice;
  onNavigateMentor?: () => void;
}

export const CareerMentorCard: React.FC<CareerMentorCardProps> = ({ advice, onNavigateMentor }) => {
  return (
    <div className="bg-white rounded-2xl p-6 border border-cardBorder shadow-card">
      
      {/* Header with AI Badge */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-primary-light flex items-center justify-center text-primary border border-primary/20">
            <Bot className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="text-base font-bold text-navy tracking-tight">AI Career Mentor</h2>
            <span className="text-[10px] font-medium text-primary">Contextual Guidance</span>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary-light text-primary text-[10px] font-bold">
          Active
        </span>
      </div>

      {/* Motivational message bubble */}
      <div className="p-3.5 rounded-xl bg-primary-subtle/50 border border-primary/20 mb-3.5">
        <p className="text-xs text-navy leading-relaxed italic">
          "{advice.motivationalMessage}"
        </p>
      </div>

      {/* Context Note */}
      <p className="text-[11px] text-navy-muted leading-relaxed mb-4">
        {advice.contextNote}
      </p>

      {/* Suggested Action Pill */}
      <div className="p-3 rounded-xl bg-gray-50 border border-cardBorder mb-4">
        <div className="flex items-start gap-2">
          <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 shrink-0" />
          <div className="flex-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-navy-muted block">
              Suggested Next Action
            </span>
            <p className="text-xs font-semibold text-navy mt-0.5">
              {advice.suggestedAction.label}
            </p>
          </div>
        </div>
      </div>

      {/* Shortcut button to AI Career Mentor page */}
      <button
        onClick={onNavigateMentor}
        className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl shadow-xs transition-colors flex items-center justify-center gap-2"
      >
        <span>Open Career Mentor Chat</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

    </div>
  );
};
