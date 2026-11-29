import React from 'react';
import { Flame, Clock, CheckCircle2, Award, TrendingUp } from 'lucide-react';
import { StudentProfile, AchievementItem } from '../../types/dashboard';

interface AchievementsGridProps {
  student: StudentProfile;
  achievements: AchievementItem[];
}

export const AchievementsGrid: React.FC<AchievementsGridProps> = ({ student, achievements }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flame':
        return <Flame className="w-4 h-4 text-amber-500" />;
      case 'Award':
        return <Award className="w-4 h-4 text-primary" />;
      case 'TrendingUp':
        return <TrendingUp className="w-4 h-4 text-mutedGreen" />;
      default:
        return <Award className="w-4 h-4 text-primary" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 border border-cardBorder shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-navy tracking-tight">Activity & Achievements</h2>
        <span className="text-[11px] font-semibold text-primary">All Badges</span>
      </div>

      {/* 3 Compact Metric Cards */}
      <div className="grid grid-cols-3 gap-3 mb-4">
        
        {/* Learning streak */}
        <div className="p-3 rounded-xl bg-background border border-cardBorder text-center flex flex-col items-center">
          <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center text-amber-500 mb-1.5">
            <Flame className="w-4 h-4" />
          </div>
          <span className="text-base sm:text-lg font-extrabold text-navy leading-none">
            {student.learningStreakDays}d
          </span>
          <span className="text-[10px] text-navy-muted font-medium mt-1">
            Streak
          </span>
        </div>

        {/* Learning hours */}
        <div className="p-3 rounded-xl bg-background border border-cardBorder text-center flex flex-col items-center">
          <div className="w-7 h-7 rounded-lg bg-primary-light flex items-center justify-center text-primary mb-1.5">
            <Clock className="w-4 h-4" />
          </div>
          <span className="text-base sm:text-lg font-extrabold text-navy leading-none">
            {student.totalLearningHours}h
          </span>
          <span className="text-[10px] text-navy-muted font-medium mt-1">
            Hours
          </span>
        </div>

        {/* Completed milestones */}
        <div className="p-3 rounded-xl bg-background border border-cardBorder text-center flex flex-col items-center">
          <div className="w-7 h-7 rounded-lg bg-mutedGreen-light flex items-center justify-center text-mutedGreen-dark mb-1.5">
            <CheckCircle2 className="w-4 h-4" />
          </div>
          <span className="text-base sm:text-lg font-extrabold text-navy leading-none">
            {student.completedMilestonesCount}
          </span>
          <span className="text-[10px] text-navy-muted font-medium mt-1">
            Milestones
          </span>
        </div>

      </div>

      {/* Recent Badges / Achievements list */}
      <div className="space-y-2">
        <span className="text-[10px] font-bold uppercase tracking-wider text-navy-muted block">
          Recent Achievements
        </span>
        {achievements.map((item) => (
          <div
            key={item.id}
            className="p-2.5 rounded-xl border border-cardBorder bg-gray-50/50 flex items-center justify-between gap-3 text-xs"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-white border border-cardBorder shadow-2xs">
                {getIcon(item.iconName)}
              </div>
              <div>
                <p className="font-semibold text-navy leading-tight">{item.title}</p>
                <p className="text-[11px] text-navy-muted">{item.description}</p>
              </div>
            </div>
            <span className="text-[10px] text-navy-muted font-medium shrink-0">
              {item.unlockedAt}
            </span>
          </div>
        ))}
      </div>

    </div>
  );
};
