// Dashboard TypeScript Interfaces for LockIn

export interface StudentProfile {
  id: string;
  name: string;
  avatarUrl: string;
  role: string;
  targetCareer: string;
  careerDescription: string;
  overallProgress: number; // 0 - 100
  learningStreakDays: number;
  totalLearningHours: number;
  completedMilestonesCount: number;
}

export type MilestoneStatus = 'completed' | 'active' | 'upcoming';

export interface Milestone {
  id: string;
  number: number;
  title: string;
  description: string;
  status: MilestoneStatus;
  completionPercentage?: number; // for active milestone
  nextRecommendedActivity?: string;
  estimatedHours?: number;
}

export interface AssessmentSummaryData {
  latestScore: number; // 0 - 100
  previousScore: number; // 0 - 100
  delta: number; // + or - percentage
  strongestSkill: {
    name: string;
    score: number;
  };
  improvementSkill: {
    name: string;
    score: number;
  };
  lastAssessedDate: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  type: 'learning' | 'assessment' | 'project';
  duration: string;
  completed: boolean;
}

export interface FuturePlanItem {
  id: string;
  title: string;
  type: 'milestone' | 'goal' | 'assessment' | 'deadline';
  targetDate: string;
  category: string;
}

export interface ActiveProject {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  technologies: string[];
  status: string;
  nextCheckpoint: string;
  targetCompletionDate: string;
  progressPercentage: number;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  unlockedAt: string;
  iconName: string;
}

export interface MentorAdvice {
  motivationalMessage: string;
  suggestedAction: {
    label: string;
    actionType: string;
    targetRoute?: string;
  };
  contextNote: string;
}
