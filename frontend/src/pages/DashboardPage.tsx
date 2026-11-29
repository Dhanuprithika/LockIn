import React, { useState } from 'react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopNav } from '../components/dashboard/TopNav';
import { CareerGoalHeader } from '../components/dashboard/CareerGoalHeader';
import { RoadmapPreview } from '../components/dashboard/RoadmapPreview';
import { ActiveProjectCard } from '../components/dashboard/ActiveProjectCard';
import { AssessmentCard } from '../components/dashboard/AssessmentCard';
import { ScheduleCard } from '../components/dashboard/ScheduleCard';
import { UpcomingPlansCard } from '../components/dashboard/UpcomingPlansCard';
import { BottomActivitySection } from '../components/dashboard/BottomActivitySection';

import { StudentProfile } from '../types/dashboard';

interface DashboardPageProps {
  student: StudentProfile;
  onNavigate: (route: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  student,
  onNavigate,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNotification, setActiveNotification] = useState<string | null>(null);

  const handleAction = (destination: string) => {
    onNavigate(destination);
    setActiveNotification(`Navigating to: ${destination}`);
    setTimeout(() => setActiveNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-darkBg-main text-textPrimary flex">
      {/* 1. Left Vertical Fixed Sidebar */}
      <Sidebar
        activeTab="dashboard"
        onNavigate={handleAction}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Layout Area offset by Sidebar width on Desktop */}
      <div className="flex-1 flex flex-col lg:pl-60 min-w-0">
        
        {/* 2. Top Navigation (Route Aware: 'dashboard' active, Career Discovery unhighlighted) */}
        <TopNav
          student={student}
          activeRoute="dashboard"
          onNavigate={handleAction}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        {/* Floating Toast Notification for Routing Feedback */}
        {activeNotification && (
          <div className="fixed bottom-5 right-5 z-50 bg-darkBg-elevated text-tealAccent text-xs font-semibold px-4 py-2.5 rounded-xl border border-tealAccent/30 shadow-2xl transition-all">
            {activeNotification}
          </div>
        )}

        {/* 3. Main Dashboard Content (Compact, balanced vertical spacing for superior first-screen visibility) */}
        <main className="flex-1 p-3.5 sm:p-5 lg:p-6 space-y-4 sm:space-y-4.5 max-w-7xl w-full mx-auto">
          
          {/* Two-Column Balanced Content Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-4.5 items-start">
            
            {/* LEFT COLUMN (7 cols) */}
            <div className="lg:col-span-7 space-y-4 sm:space-y-4.5">
              {/* 1. Career Goal Heading */}
              <CareerGoalHeader
                careerTitle={student.targetCareer}
                careerDescription={student.careerDescription}
                onDetailsClick={() => handleAction('career-discovery')}
              />

              {/* 2. Learning Roadmap (Vertical Milestone Journey) */}
              <RoadmapPreview
                onViewFullRoadmap={() => handleAction('roadmap')}
              />

              {/* 3. Active Project */}
              <ActiveProjectCard
                onNavigateHub={() => handleAction('projects')}
              />
            </div>

            {/* RIGHT COLUMN (5 cols) */}
            <div className="lg:col-span-5 space-y-4 sm:space-y-4.5">
              {/* 4. Assessment Summary */}
              <AssessmentCard
                onViewReport={() => handleAction('assessments')}
              />

              {/* 5. Today's Schedule */}
              <ScheduleCard
                onViewSchedule={() => handleAction('schedule')}
              />

              {/* 6. Upcoming Plans */}
              <UpcomingPlansCard
                onViewAll={() => handleAction('future-plans')}
              />
            </div>

          </div>

          {/* D. Bottom Dashboard Section — Learning Activity & AI Career Mentor */}
          <BottomActivitySection
            onNavigateMentor={() => handleAction('ai-mentor')}
          />

        </main>

        {/* Footer */}
        <footer className="py-4 px-6 border-t border-borderMuted/60 text-center text-xs text-textMuted">
          <p>
            LockIn — Your goals. Your pace. Your future. Build Your Career AI Hackathon.
          </p>
        </footer>

      </div>
    </div>
  );
};
