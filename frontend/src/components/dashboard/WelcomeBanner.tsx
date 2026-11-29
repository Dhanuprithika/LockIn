import React from 'react';
import { Target, ArrowUpRight, Flame, Clock, CheckCircle2 } from 'lucide-react';
import { StudentProfile } from '../../types/dashboard';
import { CircularProgress } from '../common/CircularProgress';

interface WelcomeBannerProps {
  student: StudentProfile;
  onExploreCareers?: () => void;
}

export const WelcomeBanner: React.FC<WelcomeBannerProps> = ({ student, onExploreCareers }) => {
  return (
    <div className="bg-white rounded-2xl p-6 sm:p-7 border border-cardBorder shadow-card">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        
        {/* Left Side: Welcome greeting & career direction */}
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary-subtle text-primary text-xs font-semibold">
            <Target className="w-3.5 h-3.5" />
            <span>Target Role: {student.targetCareer}</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-navy tracking-tight">
            Welcome back, {student.name.split(' ')[0]} 👋
          </h1>

          <p className="text-sm text-navy-muted leading-relaxed">
            {student.careerDescription}
          </p>

          {/* Quick metric highlights */}
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-navy font-medium">
            <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
              <Flame className="w-4 h-4 text-amber-500" />
              <span><strong className="font-bold text-navy">{student.learningStreakDays} Day</strong> Streak</span>
            </div>
            <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
              <Clock className="w-4 h-4 text-primary" />
              <span><strong className="font-bold text-navy">{student.totalLearningHours} hrs</strong> Dedicated</span>
            </div>
            <div className="flex items-center gap-1.5 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
              <CheckCircle2 className="w-4 h-4 text-mutedGreen" />
              <span><strong className="font-bold text-navy">{student.completedMilestonesCount}</strong> Milestones Done</span>
            </div>
          </div>
        </div>

        {/* Right Side: Circular Progress for Overall Career Progress */}
        <div className="w-full lg:w-auto flex items-center justify-between lg:justify-center gap-6 p-4 rounded-xl bg-background/60 border border-cardBorder/80">
          <div className="text-left lg:text-right">
            <span className="text-xs uppercase font-semibold tracking-wider text-navy-muted block">
              Overall Journey
            </span>
            <p className="text-sm font-bold text-navy mt-0.5">
              Career Readiness
            </p>
            <button
              onClick={onExploreCareers}
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:text-primary-hover transition-colors"
            >
              Adjust Goal <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <CircularProgress
            percentage={student.overallProgress}
            size={96}
            strokeWidth={8}
            color="#7566E8"
            trackColor="#EAE7FB"
            sublabel="Ready"
          />
        </div>

      </div>
    </div>
  );
};
