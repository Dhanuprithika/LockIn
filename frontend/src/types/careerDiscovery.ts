export type CareerDomain =
  | 'Engineering & Technology'
  | 'Business & Management'
  | 'Finance'
  | 'Design & Creative'
  | 'Education & Research'
  | 'Other domains';

export interface CareerRole {
  id: string;
  title: string;
  domain: CareerDomain;
  isMvpSupported: boolean;
  shortDescription: string;
  skillTags: string[];
  
  // Detailed career profile (fully functional for MVP Engineering & Technology)
  overview?: string;
  responsibilities?: string[];
  technicalSkills?: string[];
  softSkills?: string[];
  toolsAndTech?: string[];
  knowledgeAreas?: string[];
  careerProgression?: string[];
  exampleProjects?: string[];
}

export interface CareerRecommendation {
  careerId: string;
  careerTitle: string;
  matchScore: number; // 0 - 100
  reasoning: string;
  relevantExistingSkills: string[];
  skillsToDevelop: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'agent';
  text: string;
  timestamp: string;
  suggestedPrompts?: string[];
}
