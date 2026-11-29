import {
  StudentProfile,
  Milestone,
  AssessmentSummaryData,
  ScheduleItem,
  FuturePlanItem,
  ActiveProject,
  AchievementItem,
  MentorAdvice
} from '../types/dashboard';

/**
 * SAMPLE / MOCK DATA FOR INITIAL UI PROTOTYPE
 * Note: Clearly identified sample data for frontend prototype display.
 * Ready for future backend/API integration.
 */
export const SAMPLE_STUDENT: StudentProfile = {
  id: 'stu-101',
  name: 'Alex Rivera',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  role: 'Aspiring AI Full Stack Engineer',
  targetCareer: 'AI Full Stack Engineer',
  careerDescription: 'Master modern frontend architectures, robust backend microservices, and practical LLM/RAG integration for production-ready AI applications.',
  overallProgress: 68,
  learningStreakDays: 14,
  totalLearningHours: 42.5,
  completedMilestonesCount: 3,
};

export const SAMPLE_MILESTONES: Milestone[] = [
  {
    id: 'm-1',
    number: 1,
    title: 'Frontend Fundamentals & React Systems',
    description: 'Component lifecycles, custom hooks, state synchronization, and Tailwind design tokens.',
    status: 'completed',
    estimatedHours: 20
  },
  {
    id: 'm-2',
    number: 2,
    title: 'REST & GraphQL Backend Microservices',
    description: 'API routing, JWT authentication, rate limiting, and PostgreSQL relational schemas.',
    status: 'completed',
    estimatedHours: 25
  },
  {
    id: 'm-3',
    number: 3,
    title: 'Modern Async Patterns & WebSockets',
    description: 'Real-time event streams, bi-directional messaging, and optimistic UI updates.',
    status: 'completed',
    estimatedHours: 18
  },
  {
    id: 'm-4',
    number: 4,
    title: 'AI Integration, Prompt Engineering & RAG',
    description: 'Vector embeddings, chunking strategies, semantic retrieval pipelines, and streaming LLM responses.',
    status: 'active',
    completionPercentage: 62,
    nextRecommendedActivity: 'Implement Semantic Chunking with Vector Database Retrieval',
    estimatedHours: 30
  },
  {
    id: 'm-5',
    number: 5,
    title: 'Production Deployment & Observability',
    description: 'Docker containerization, CI/CD automated pipelines, cloud edge functions, and telemetry logging.',
    status: 'upcoming',
    estimatedHours: 22
  },
  {
    id: 'm-6',
    number: 6,
    title: 'Capstone AI Platform & Portfolio Defense',
    description: 'End-to-end multi-tenant AI SaaS deployment with benchmark evaluations and technical review.',
    status: 'upcoming',
    estimatedHours: 35
  }
];

export const SAMPLE_ASSESSMENT_SUMMARY: AssessmentSummaryData = {
  latestScore: 84,
  previousScore: 72,
  delta: 12,
  strongestSkill: {
    name: 'React & Component Architecture',
    score: 92
  },
  improvementSkill: {
    name: 'Vector Search & Embeddings',
    score: 58
  },
  lastAssessedDate: '2 days ago'
};

export const SAMPLE_TODAY_SCHEDULE: ScheduleItem[] = [
  {
    id: 'sch-1',
    time: '09:30 AM',
    title: 'Deep Dive: Hybrid Search (BM25 + Dense Vectors)',
    type: 'learning',
    duration: '45 mins',
    completed: true
  },
  {
    id: 'sch-2',
    time: '11:15 AM',
    title: 'Milestone 4 Progress Diagnostic Quiz',
    type: 'assessment',
    duration: '20 mins',
    completed: true
  },
  {
    id: 'sch-3',
    time: '02:00 PM',
    title: 'Build Streaming Response Hook in React',
    type: 'project',
    duration: '60 mins',
    completed: false
  },
  {
    id: 'sch-4',
    time: '04:30 PM',
    title: 'Code Review: Error Boundary & Fallbacks',
    type: 'learning',
    duration: '30 mins',
    completed: false
  }
];

export const SAMPLE_FUTURE_PLANS: FuturePlanItem[] = [
  {
    id: 'fp-1',
    title: 'Milestone 4 Final Skill Gap Reassessment',
    type: 'assessment',
    targetDate: 'Dec 03, 2026',
    category: 'Assessment'
  },
  {
    id: 'fp-2',
    title: 'RAG Knowledge-Base Search MVP Milestone Completion',
    type: 'milestone',
    targetDate: 'Dec 05, 2026',
    category: 'Milestone'
  },
  {
    id: 'fp-3',
    title: 'Deploy Dockerized FastAPI Container to Staging',
    type: 'deadline',
    targetDate: 'Dec 08, 2026',
    category: 'Deadline'
  },
  {
    id: 'fp-4',
    title: 'Short-Term Target: Solidify Vector Retrieval Mastery (>80%)',
    type: 'goal',
    targetDate: 'Dec 12, 2026',
    category: 'Career Goal'
  }
];

export const SAMPLE_ACTIVE_PROJECT: ActiveProject = {
  id: 'proj-1',
  title: 'DocuQuery — Contextual AI Documentation Assistant',
  difficulty: 'Intermediate',
  technologies: ['React', 'TypeScript', 'Tailwind', 'FastAPI', 'Gemini API', 'ChromaDB'],
  status: 'In Development',
  nextCheckpoint: 'Connect Streaming Markdown Renderer to AI Endpoint',
  targetCompletionDate: 'Dec 10, 2026',
  progressPercentage: 55
};

export const SAMPLE_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-1',
    title: '14-Day Consistency Streak',
    description: 'Maintained active daily learning schedule for 2 consecutive weeks.',
    unlockedAt: 'Today',
    iconName: 'Flame'
  },
  {
    id: 'ach-2',
    title: 'Full Stack Foundation Master',
    description: 'Completed both Frontend and Backend core milestone modules.',
    unlockedAt: '3 days ago',
    iconName: 'Award'
  },
  {
    id: 'ach-3',
    title: 'Assessment Climber (+12%)',
    description: 'Increased assessment score by double digits on Milestone 3.',
    unlockedAt: 'Last week',
    iconName: 'TrendingUp'
  }
];

export const SAMPLE_MENTOR_ADVICE: MentorAdvice = {
  motivationalMessage: "You've built strong foundations in component architecture and backend services. Tackling Vector Retrieval will elevate you into the top 10% of junior AI engineers.",
  suggestedAction: {
    label: 'Practice Hybrid Vector Indexing',
    actionType: 'start_learning',
    targetRoute: '/roadmap'
  },
  contextNote: 'Based on your latest assessment score in Vector Embeddings (58%), focused practice today will yield your highest learning return.'
};
