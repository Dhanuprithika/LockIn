import React, { useState } from 'react';
import { Compass, Bell, ChevronDown, User, Settings, LogOut, Menu } from 'lucide-react';
import { StudentProfile } from '../../types/dashboard';

interface TopNavProps {
  student: StudentProfile;
  activeRoute: string;
  onNavigate?: (page: string) => void;
  onOpenMobileMenu?: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  student,
  activeRoute,
  onNavigate,
  onOpenMobileMenu
}) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const isCareerDiscoveryActive = activeRoute === 'career-discovery';

  return (
    <header className="sticky top-0 z-30 bg-darkBg-main/90 backdrop-blur-md border-b border-borderMuted h-14">
      <div className="h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left Mobile Menu Toggle */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={onOpenMobileMenu}
            className="p-1.5 rounded-lg text-textSecondary hover:text-textPrimary hover:bg-darkBg-card border border-borderMuted"
            aria-label="Open navigation menu"
          >
            <Menu className="w-4 h-4" />
          </button>
          <span className="text-base font-bold text-textPrimary tracking-tight">
            Lock<span className="text-tealAccent">In</span>
          </span>
        </div>

        {/* Empty left placeholder on desktop for alignment */}
        <div className="hidden lg:block"></div>

        {/* Right Navigation & Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          
          {/* Career Discovery Shortcut (Only active/highlighted when on career-discovery route) */}
          <button
            onClick={() => onNavigate?.('career-discovery')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              isCareerDiscoveryActive
                ? 'text-tealAccent bg-tealAccent-subtle/90 border border-tealAccent/30'
                : 'text-textSecondary hover:text-textPrimary bg-darkBg-card hover:bg-darkBg-elevated border border-borderMuted'
            }`}
            title="Explore Career Paths"
          >
            <Compass className={`w-3.5 h-3.5 ${isCareerDiscoveryActive ? 'text-tealAccent' : 'text-textMuted'}`} />
            <span className="hidden sm:inline">Career Discovery</span>
          </button>

          {/* Notification Icon */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="p-1.5 rounded-lg text-textSecondary hover:text-textPrimary hover:bg-darkBg-card transition-colors relative border border-transparent hover:border-borderMuted"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-tealAccent ring-2 ring-darkBg-main"></span>
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-darkBg-card rounded-xl shadow-xl border border-borderMuted p-3 z-50">
                <div className="text-xs font-semibold text-textPrimary mb-2 flex items-center justify-between">
                  <span>Notifications</span>
                  <span className="text-tealAccent text-[11px] cursor-pointer">Mark all read</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-lg bg-darkBg-elevated/70 border border-borderMuted text-textPrimary">
                    <p className="font-medium text-xs text-tealAccent">Milestone 2 Backend Progress</p>
                    <p className="text-[11px] text-textSecondary mt-0.5">Assessment quiz ready for review.</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-darkBg-elevated/50 border border-borderMuted text-textPrimary">
                    <p className="font-medium text-xs">Project Checkpoint Approaching</p>
                    <p className="text-[11px] text-textSecondary mt-0.5">AI Documentation Assistant checkpoint due in 2 days.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="h-4 w-[1px] bg-borderMuted"></div>

          {/* Student Profile & Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 p-1 rounded-lg hover:bg-darkBg-card transition-colors border border-transparent hover:border-borderMuted"
            >
              <img
                src={student.avatarUrl}
                alt={student.name}
                className="w-6 h-6 rounded-full object-cover ring-1 ring-tealAccent/40"
              />
              <div className="hidden md:flex flex-col text-left">
                <span className="text-xs font-semibold text-textPrimary leading-none">
                  {student.name}
                </span>
                <span className="text-[10px] text-textMuted mt-0.5 leading-none">
                  Student (Demo)
                </span>
              </div>
              <ChevronDown className="w-3 h-3 text-textMuted hidden md:inline" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-52 bg-darkBg-card rounded-xl shadow-xl border border-borderMuted py-1.5 z-50 text-xs">
                <div className="px-3.5 py-2 border-b border-borderMuted">
                  <p className="font-semibold text-textPrimary">{student.name}</p>
                  <p className="text-textMuted text-[10px] truncate">{student.role}</p>
                </div>
                <button
                  onClick={() => { setProfileOpen(false); onNavigate?.('profile'); }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-textSecondary hover:text-textPrimary hover:bg-darkBg-elevated text-left"
                >
                  <User className="w-3.5 h-3.5 text-textMuted" />
                  <span>My Profile</span>
                </button>
                <button
                  onClick={() => { setProfileOpen(false); onNavigate?.('settings'); }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-textSecondary hover:text-textPrimary hover:bg-darkBg-elevated text-left"
                >
                  <Settings className="w-3.5 h-3.5 text-textMuted" />
                  <span>Settings</span>
                </button>
                <div className="border-t border-borderMuted mt-1 pt-1">
                  <button
                    onClick={() => { setProfileOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-red-400 hover:bg-darkBg-elevated text-left"
                  >
                    <LogOut className="w-3.5 h-3.5 text-red-400" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
