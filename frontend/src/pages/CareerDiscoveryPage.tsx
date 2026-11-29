import React, { useState, useMemo } from 'react';
import { Search, CheckCircle2, ArrowRight, Filter } from 'lucide-react';
import { Sidebar } from '../components/dashboard/Sidebar';
import { TopNav } from '../components/dashboard/TopNav';
import { CareerCard } from '../components/career/CareerCard';
import { CareerDetailsModal } from '../components/career/CareerDetailsModal';
import { CareerRecommendationsSection } from '../components/career/CareerRecommendationsSection';
import { CareerComparison } from '../components/career/CareerComparison';
import { CareerMentorChat } from '../components/career/CareerMentorChat';

import { CAREER_CATALOGUE, SAMPLE_AI_RECOMMENDATIONS } from '../data/careerCatalogue';
import { CareerRole } from '../types/careerDiscovery';
import { StudentProfile } from '../types/dashboard';

interface CareerDiscoveryPageProps {
  student: StudentProfile;
  onNavigate: (route: string) => void;
  onUpdateTargetCareer: (careerTitle: string, careerDescription?: string) => void;
}

export const CareerDiscoveryPage: React.FC<CareerDiscoveryPageProps> = ({
  student,
  onNavigate,
  onUpdateTargetCareer,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<string>('All Careers');
  const [activeModalCareer, setActiveModalCareer] = useState<CareerRole | null>(null);
  const [confirmedCareer, setConfirmedCareer] = useState<CareerRole | null>(null);

  const domains: string[] = [
    'All Careers',
    'Engineering & Technology',
    'Business & Management',
    'Finance',
    'Design & Creative',
    'Education & Research',
  ];

  // Search & Filter Memo
  const filteredCareers = useMemo(() => {
    return CAREER_CATALOGUE.filter((career) => {
      const matchesDomain =
        selectedDomain === 'All Careers' || career.domain === selectedDomain;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        career.title.toLowerCase().includes(q) ||
        career.shortDescription.toLowerCase().includes(q) ||
        career.domain.toLowerCase().includes(q) ||
        career.skillTags.some((tag) => tag.toLowerCase().includes(q));

      return matchesDomain && matchesSearch;
    });
  }, [searchQuery, selectedDomain]);

  const handleSelectCareer = (career: CareerRole) => {
    if (!career.isMvpSupported) return;
    onUpdateTargetCareer(career.title, career.shortDescription);
    setConfirmedCareer(career);
    setActiveModalCareer(null);
  };

  const handleExploreRecommendedCareer = (careerId: string) => {
    const found = CAREER_CATALOGUE.find((c) => c.id === careerId);
    if (found) {
      setActiveModalCareer(found);
    }
  };

  return (
    <div className="min-h-screen bg-darkBg-main text-textPrimary flex">
      {/* 1. Left Vertical Fixed Sidebar */}
      <Sidebar
        activeTab="career-discovery"
        onNavigate={onNavigate}
        isOpenMobile={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-60 min-w-0">
        
        {/* 2. Top Navigation */}
        <TopNav
          student={student}
          activeRoute="career-discovery"
          onNavigate={onNavigate}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        {/* 3. Main Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl w-full mx-auto">
          
          {/* A. Page Heading & Search Interface */}
          <div className="bg-darkBg-card rounded-2xl p-6 border border-borderMuted shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-tealAccent"></span>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-tealAccent">
                    CAREER EXPLORATION & PATHWAYS
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-textPrimary tracking-tight mt-1">
                  Career Discovery
                </h1>
                <p className="text-xs sm:text-sm text-textSecondary mt-1 max-w-2xl leading-relaxed">
                  Explore possibilities, discover your strengths, and find a career path that fits your ambitions.
                </p>
              </div>

              {/* Current Active Target Badge */}
              <div className="p-3 rounded-xl bg-darkBg-elevated border border-borderMuted self-start md:self-auto text-left md:text-right">
                <span className="text-[10px] font-semibold text-textMuted uppercase tracking-wider block">
                  Current Selected Goal
                </span>
                <span className="text-xs font-bold text-tealAccent mt-0.5 block">
                  {student.targetCareer}
                </span>
              </div>
            </div>

            {/* Clear Search Interface */}
            <div className="relative">
              <Search className="w-4 h-4 text-textMuted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any career, role or profession..."
                className="w-full bg-darkBg-elevated text-xs sm:text-sm text-textPrimary placeholder-textMuted pl-10 pr-4 py-3 rounded-xl border border-borderMuted focus:outline-none focus:border-tealAccent transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-textMuted hover:text-textPrimary"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Domain Filters */}
            <div className="flex flex-wrap gap-2 pt-1">
              {domains.map((dom) => {
                const isActive = selectedDomain === dom;
                return (
                  <button
                    key={dom}
                    onClick={() => setSelectedDomain(dom)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-tealAccent text-darkBg-main font-bold shadow-sm'
                        : 'bg-darkBg-elevated text-textSecondary hover:text-textPrimary border border-borderMuted'
                    }`}
                  >
                    {dom}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Target Selection Confirmation Banner (if student selects new career) */}
          {confirmedCareer && (
            <div className="p-4 rounded-xl bg-tealAccent-subtle/80 border border-tealAccent/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fadeIn">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-tealAccent text-darkBg-main flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-xs font-bold text-textPrimary">
                    Target Career Updated: <span className="text-tealAccent">{confirmedCareer.title}</span>
                  </h3>
                  <p className="text-[11px] text-textSecondary mt-0.5">
                    Saved to your student profile. Proceed to your initial diagnostic skill assessment.
                  </p>
                </div>
              </div>

              <button
                onClick={() => onNavigate('assessments')}
                className="px-4 py-2 rounded-lg bg-tealAccent hover:bg-tealAccent-hover text-darkBg-main text-xs font-bold transition-colors flex items-center justify-center gap-1.5 shrink-0"
              >
                <span>Proceed to Skill Assessment</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* F. AI-Powered Personalised Career Recommendations */}
          <CareerRecommendationsSection
            recommendations={SAMPLE_AI_RECOMMENDATIONS}
            onExploreCareer={handleExploreRecommendedCareer}
          />

          {/* B & D. Career Catalogue Results */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-tealAccent" />
                <h2 className="text-sm font-bold text-textPrimary">
                  Career Catalogue ({filteredCareers.length} roles found)
                </h2>
              </div>
              <span className="text-[11px] text-textMuted">
                Engineering workflows fully enabled
              </span>
            </div>

            {filteredCareers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredCareers.map((career) => (
                  <CareerCard
                    key={career.id}
                    career={career}
                    isSelected={student.targetCareer === career.title}
                    onViewDetails={(c) => setActiveModalCareer(c)}
                  />
                ))}
              </div>
            ) : (
              <div className="p-12 text-center bg-darkBg-card rounded-xl border border-borderMuted space-y-3">
                <p className="text-xs text-textSecondary">
                  No careers matching "<strong className="text-textPrimary">{searchQuery}</strong>" in {selectedDomain}.
                </p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedDomain('All Careers'); }}
                  className="px-3 py-1.5 rounded-lg bg-darkBg-elevated text-xs font-semibold text-tealAccent border border-tealAccent/30"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>

          {/* G. Career Comparison Tool */}
          <CareerComparison
            careers={CAREER_CATALOGUE}
            onSelectCareer={handleSelectCareer}
          />

          {/* H. Personalised AI Career Agent Chat */}
          <CareerMentorChat
            student={student}
            selectedCareerTitle={student.targetCareer}
          />

        </main>

        {/* Footer */}
        <footer className="py-5 px-6 border-t border-borderMuted/60 text-center text-xs text-textMuted">
          <p>
            LockIn — Your goals. Your pace. Your future. Build Your Career AI Hackathon.
          </p>
        </footer>

      </div>

      {/* Career Details Modal */}
      {activeModalCareer && (
        <CareerDetailsModal
          career={activeModalCareer}
          isCurrentlySelected={student.targetCareer === activeModalCareer.title}
          onClose={() => setActiveModalCareer(null)}
          onSelectCareer={handleSelectCareer}
        />
      )}
    </div>
  );
};
