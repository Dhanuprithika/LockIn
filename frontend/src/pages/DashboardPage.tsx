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

import { SAMPLE_STUDENT } from '../data/mockData';

export const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNotification, setActiveNotification] = useState<string | null>(null);

  const handleNavigation = (destination: string) => {
    setActiveTab(destination);
    setActiveNotification(`Navigation: "${destination}" module selected.`);
    setTimeout(() => setActiveNotification(null), 3000);
  };

  return (
    <div className="min-h-screen bg-darkBg-main text-textPrimary flex">
      {/* 1. Left Vertical Fixed Sidebar */}
      <Sidebar
        activeTab={activeTab}
        onNavigate={handleNavigation}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Layout Area offset by Sidebar width on Desktop */}
      <div className="flex-1 flex flex-col lg:pl-60 min-w-0">
        
        {/* 2. Top Navigation */}
        <TopNav
          student={SAMPLE_STUDENT}
          onNavigate={handleNavigation}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        {/* Floating Toast Notification for Routing Feedback */}
        {activeNotification && (
          <div className="fixed bottom-5 right-5 z-50 bg-darkBg-elevated text-tealAccent text-xs font-semibold px-4 py-2.5 rounded-xl border border-tealAccent/30 shadow-2xl transition-all">
            {activeNotification}
          </div>
        )}

        {/* 3. Main Dashboard Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          
          {/* Two-Column Balanced Content Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* LEFT COLUMN (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Career Goal Heading */}
              <CareerGoalHeader
                onDetailsClick={() => handleNavigation('career-discovery')}
              />

              {/* 2. Learning Roadmap (Vertical Milestone Journey) */}
              <RoadmapPreview
                onViewFullRoadmap={() => handleNavigation('roadmap')}
              />

              {/* 3. Active Project */}
              <ActiveProjectCard
                onNavigateHub={() => handleNavigation('projects')}
              />
            </div>

            {/* RIGHT COLUMN (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              {/* 4. Assessment Summary */}
              <AssessmentCard
                onViewReport={() => handleNavigation('assessments')}
              />

              {/* 5. Today's Schedule */}
              <ScheduleCard
                onViewSchedule={() => handleNavigation('schedule')}
              />

              {/* 6. Upcoming Plans */}
              <UpcomingPlansCard
                onViewAll={() => handleNavigation('future-plans')}
              />
            </div>

          </div>

          {/* D. Bottom Dashboard Section — Learning Activity & AI Career Mentor */}
          <BottomActivitySection
            onNavigateMentor={() => handleNavigation('ai-mentor')}
          />

        </main>

        {/* Footer */}
        <footer className="py-5 px-6 border-t border-borderMuted/60 text-center text-xs text-textMuted">
          <p>
            LockIn — Your goals. Your pace. Your future. Build Your Career AI Hackathon.
          </p>
        </footer>

      </div>
    </div>
  );
};
