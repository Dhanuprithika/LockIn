import React, { useState } from 'react';
import { Header } from '../components/dashboard/Header';
import { WelcomeBanner } from '../components/dashboard/WelcomeBanner';
import { RoadmapJourney } from '../components/dashboard/RoadmapJourney';
import { AssessmentSummary } from '../components/dashboard/AssessmentSummary';
import { TodaySchedule } from '../components/dashboard/TodaySchedule';
import { FuturePlans } from '../components/dashboard/FuturePlans';
import { ProjectSpotlight } from '../components/dashboard/ProjectSpotlight';
import { AchievementsGrid } from '../components/dashboard/AchievementsGrid';
import { CareerMentorCard } from '../components/dashboard/CareerMentorCard';

import {
  SAMPLE_STUDENT,
  SAMPLE_MILESTONES,
  SAMPLE_ASSESSMENT_SUMMARY,
  SAMPLE_TODAY_SCHEDULE,
  SAMPLE_FUTURE_PLANS,
  SAMPLE_ACTIVE_PROJECT,
  SAMPLE_ACHIEVEMENTS,
  SAMPLE_MENTOR_ADVICE,
} from '../data/mockData';

export const DashboardPage: React.FC = () => {
  // State for interactive features (e.g., checking off a today's schedule task)
  const [schedule, setSchedule] = useState(SAMPLE_TODAY_SCHEDULE);
  const [activeNotification, setActiveNotification] = useState<string | null>(null);

  const handleToggleScheduleTask = (id: string) => {
    setSchedule((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleNavigation = (destination: string) => {
    setActiveNotification(`Navigating to: ${destination} (Ready for page router integration)`);
    setTimeout(() => setActiveNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Navigation Header */}
      <Header student={SAMPLE_STUDENT} onNavigate={handleNavigation} />

      {/* Toast Notification Banner (for simulated routing & actions) */}
      {activeNotification && (
        <div className="fixed bottom-5 right-5 z-50 bg-navy text-white text-xs font-medium px-4 py-2.5 rounded-xl shadow-lg transition-all animate-bounce">
          {activeNotification}
        </div>
      )}

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        
        {/* 1. Welcome & Career Overview */}
        <WelcomeBanner
          student={SAMPLE_STUDENT}
          onExploreCareers={() => handleNavigation('Career Discovery')}
        />

        {/* 2. Main 2-Column Responsive Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Left Column: Learning Roadmap & Active Project (7 cols) */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            {/* Learning Roadmap: Vertical Milestone Journey */}
            <RoadmapJourney
              milestones={SAMPLE_MILESTONES}
              onViewAllRoadmap={() => handleNavigation('Full Roadmap')}
            />

            {/* Active Projects Spotlight */}
            <ProjectSpotlight
              project={SAMPLE_ACTIVE_PROJECT}
              onNavigateHub={() => handleNavigation('Project Hub')}
            />

            {/* Future Plans & Deadlines */}
            <FuturePlans plans={SAMPLE_FUTURE_PLANS} />
          </div>

          {/* Right Column: AI Mentor, Assessment, Schedule, Achievements (5 cols) */}
          <div className="lg:col-span-5 space-y-6 sm:space-y-8">
            
            {/* AI Career Mentor Compact Card */}
            <CareerMentorCard
              advice={SAMPLE_MENTOR_ADVICE}
              onNavigateMentor={() => handleNavigation('AI Career Mentor')}
            />

            {/* Assessment Summary with Circular Progress */}
            <AssessmentSummary
              assessment={SAMPLE_ASSESSMENT_SUMMARY}
              onNavigateAssessment={() => handleNavigation('Skill Assessment')}
            />

            {/* Today's Schedule with Interactive Toggle */}
            <TodaySchedule
              schedule={schedule}
              onToggleTask={handleToggleScheduleTask}
            />

            {/* Activity & Compact Achievements */}
            <AchievementsGrid
              student={SAMPLE_STUDENT}
              achievements={SAMPLE_ACHIEVEMENTS}
            />

          </div>

        </div>

      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-cardBorder py-6 bg-white/50 text-center text-xs text-navy-muted">
        <p>
          LOCKIN — Your goals. Your pace. Your future. Built for the Build Your Career AI Hackathon.
        </p>
      </footer>
    </div>
  );
};
