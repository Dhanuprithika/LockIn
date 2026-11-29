import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { RoleCard } from '../components/RoleCard';
import { SidePanel } from '../components/SidePanel';
import { SkillChip } from '../components/SkillChip';
import { ALL_CAREER_ROLES } from '../mock/mockData';
import { recommendCareers } from '../api/api';
import { Compass, Check, ArrowRight } from 'lucide-react';

export const Careers = () => {
  const navigate = useNavigate();
  const {
    profile,
    targetRole,
    setTargetRole,
    recommendationsCache,
    setRecommendationsCache,
    setCurrentPage
  } = useApp();

  const [loading, setLoading] = useState(!recommendationsCache);
  const [recommendations, setRecommendations] = useState(recommendationsCache || []);
  const [selectedPanelRole, setSelectedPanelRole] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    setCurrentPage('/careers');
  }, [setCurrentPage]);

  // Load recommendations on first visit and cache in context
  useEffect(() => {
    if (recommendationsCache) {
      setRecommendations(recommendationsCache);
      setLoading(false);
      return;
    }

    let isMounted = true;
    recommendCareers({ profile }).then((res) => {
      if (isMounted) {
        setRecommendations(res.recommendations);
        setRecommendationsCache(res.recommendations);
        setLoading(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [profile, recommendationsCache, setRecommendationsCache]);

  const handleSelectRole = (roleName) => {
    setTargetRole(roleName);
    setSelectedPanelRole(null);
    setToastMessage(`Target set: ${roleName}`);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const openRoleDetails = (roleName) => {
    const found = ALL_CAREER_ROLES.find((r) => r.role === roleName) || {
      role: roleName,
      topSkills: ['Python', 'SQL', 'Git', 'System Design'],
      typicalDay: 'Develop and evaluate algorithms, optimize code pipelines, and integrate models with production systems.'
    };
    setSelectedPanelRole(found);
  };

  return (
    <div className="space-y-8">
      {/* PageHeader */}
      <PageHeader
        title="Careers"
        subtitle="Picked for you, based on your profile."
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-card border border-teal text-text text-xs px-4 py-3 rounded-card shadow-2xl flex items-center gap-3 animate-bounce">
          <Check className="w-4 h-4 text-teal" />
          <span>{toastMessage}</span>
          <button
            onClick={() => navigate('/assessment')}
            className="text-xs font-bold text-teal hover:underline ml-2"
          >
            Take the assessment →
          </button>
        </div>
      )}

      {/* SECTION A: Recommended for you - 3 large RoleCards */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold text-muted uppercase tracking-wider">
          Recommended for you
        </h2>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-card border border-border rounded-card p-6 h-48 animate-pulse flex flex-col justify-between"
              >
                <div className="w-10 h-10 rounded-full bg-border/40"></div>
                <div className="space-y-2">
                  <div className="h-5 bg-border/40 rounded w-2/3"></div>
                  <div className="h-3 bg-border/40 rounded w-full"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {(recommendations || []).map((item, idx) => (
              <RoleCard
                key={item.role}
                role={item.role}
                matchPercent={item.matchPercent}
                reason={item.reason}
                isBestFit={idx === 0}
                onClick={() => openRoleDetails(item.role)}
              />
            ))}
          </div>
        )}
      </section>

      {/* SECTION B: All careers - grid of small cards (4 per row) */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold text-muted uppercase tracking-wider">
          All careers
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {ALL_CAREER_ROLES.map((roleItem) => {
            const isSelected = targetRole === roleItem.role;
            return (
              <div
                key={roleItem.role}
                onClick={() => openRoleDetails(roleItem.role)}
                className={`bg-card rounded-card p-5 border cursor-pointer card-hover flex flex-col justify-between min-h-[110px] ${
                  isSelected ? 'border-teal' : 'border-border'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-full bg-teal-soft flex items-center justify-center text-teal">
                    <Compass className="w-4 h-4" />
                  </div>
                  {isSelected && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-soft text-teal border border-teal/30">
                      Selected
                    </span>
                  )}
                </div>

                <h3 className="text-sm font-bold text-text mt-3 tracking-tight">
                  {roleItem.role}
                </h3>
              </div>
            );
          })}
        </div>
      </section>

      {/* SIDE PANEL (opens from right, 420px) */}
      <SidePanel
        isOpen={!!selectedPanelRole}
        onClose={() => setSelectedPanelRole(null)}
        title={selectedPanelRole?.role || 'Career Details'}
      >
        {selectedPanelRole && (
          <div className="space-y-6">
            {/* Key skills */}
            <div className="space-y-2">
              <span className="text-xs text-muted uppercase font-bold tracking-wider block">
                Key skills
              </span>
              <div className="flex flex-wrap gap-2">
                {selectedPanelRole.topSkills.map((sk) => (
                  <SkillChip key={sk} name={sk} />
                ))}
              </div>
            </div>

            {/* A typical day */}
            <div className="space-y-2">
              <span className="text-xs text-muted uppercase font-bold tracking-wider block">
                A typical day
              </span>
              <p className="text-xs text-muted leading-relaxed">
                {selectedPanelRole.typicalDay}
              </p>
            </div>

            {/* Primary Action Button */}
            <div className="pt-6 border-t border-border">
              <button
                type="button"
                disabled={targetRole === selectedPanelRole.role}
                onClick={() => handleSelectRole(selectedPanelRole.role)}
                className={`w-full h-[44px] rounded-btn font-bold text-xs transition-colors flex items-center justify-center gap-2 ${
                  targetRole === selectedPanelRole.role
                    ? 'bg-border text-muted cursor-not-allowed opacity-60'
                    : 'bg-teal text-black hover:bg-teal-hover cursor-pointer'
                }`}
              >
                <span>{targetRole === selectedPanelRole.role ? 'Selected' : 'Select this career'}</span>
                {targetRole !== selectedPanelRole.role && <ArrowRight className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}
      </SidePanel>

    </div>
  );
};
