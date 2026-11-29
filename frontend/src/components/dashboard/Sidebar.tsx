import React from 'react';
import {
  LayoutDashboard,
  Compass,
  Map,
  FileCheck2,
  FolderGit2,
  Calendar,
  Clock,
  Bot,
  Sparkles,
  Moon
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onNavigate,
  isOpenMobile,
  onCloseMobile
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'career-discovery', label: 'Career Discovery', icon: Compass },
    { id: 'roadmap', label: 'Learning Roadmap', icon: Map },
    { id: 'assessments', label: 'Assessments', icon: FileCheck2 },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'future-plans', label: 'Future Plans', icon: Clock },
    { id: 'ai-mentor', label: 'AI Mentor', icon: Bot },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 bg-black/70 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 w-60 bg-darkBg-sidebar border-r border-borderMuted flex flex-col justify-between z-50 transition-transform duration-200 lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div>
          <div className="h-16 flex items-center px-6 border-b border-borderMuted/60">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-tealAccent-subtle border border-tealAccent/30 flex items-center justify-center text-tealAccent">
                <Sparkles className="w-4 h-4 text-tealAccent" />
              </div>
              <span className="text-lg font-bold tracking-tight text-textPrimary">
                Lock<span className="text-tealAccent">In</span>
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="p-3.5 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-medium transition-colors text-left ${
                    isActive
                      ? 'bg-tealAccent-subtle/80 text-tealAccent border border-tealAccent/20'
                      : 'text-textSecondary hover:text-textPrimary hover:bg-darkBg-elevated/60'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-tealAccent' : 'text-textMuted'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Theme Indicator */}
        <div className="p-4 border-t border-borderMuted/60">
          <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-darkBg-card border border-borderMuted text-xs text-textSecondary">
            <div className="flex items-center gap-2">
              <Moon className="w-3.5 h-3.5 text-tealAccent" />
              <span className="text-[11px] font-medium">Dark Mode</span>
            </div>
            <span className="w-2 h-2 rounded-full bg-tealAccent ring-2 ring-tealAccent-subtle"></span>
          </div>
        </div>
      </aside>
    </>
  );
};
