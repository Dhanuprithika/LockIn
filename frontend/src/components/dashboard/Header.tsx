import React, { useState } from 'react';
import { Compass, Bell, ChevronDown, Sparkles, User, Settings, LogOut } from 'lucide-react';
import { StudentProfile } from '../../types/dashboard';

interface HeaderProps {
  student: StudentProfile;
  onNavigate?: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ student, onNavigate }) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-cardBorder">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm shadow-primary/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-xl font-bold tracking-tight text-navy">
              Lock<span className="text-primary">In</span>
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs font-medium text-navy-muted border-l border-gray-200 pl-2">
              Career AI
            </span>
          </div>
        </div>

        {/* Right Navigation & Controls */}
        <div className="flex items-center gap-3 sm:gap-4">
          
          {/* Career Discovery Shortcut */}
          <button
            onClick={() => onNavigate?.('career-discovery')}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium text-primary bg-primary-light hover:bg-primary-subtle transition-colors duration-150 border border-primary/20"
            title="Explore Career Paths"
          >
            <Compass className="w-4 h-4 text-primary" />
            <span className="hidden sm:inline">Career Discovery</span>
          </button>

          {/* Notification Icon */}
          <div className="relative">
            <button
              onClick={() => setNotifOpen(!notifOpen)}
              className="p-2 rounded-lg text-navy-muted hover:text-navy hover:bg-gray-100 transition-colors duration-150 relative"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary ring-2 ring-white"></span>
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-card-hover border border-cardBorder p-3 z-50">
                <div className="text-xs font-semibold text-navy mb-2 flex items-center justify-between">
                  <span>Notifications</span>
                  <span className="text-primary font-normal">Mark all read</span>
                </div>
                <div className="space-y-2 text-xs text-navy-muted">
                  <div className="p-2 rounded-lg bg-primary-subtle/50 text-navy">
                    <p className="font-medium text-xs">Milestone 4 Quiz Ready</p>
                    <p className="text-[11px] text-navy-muted mt-0.5">Test your RAG vector knowledge.</p>
                  </div>
                  <div className="p-2 rounded-lg bg-gray-50 text-navy">
                    <p className="font-medium text-xs">Project Checkpoint Approaching</p>
                    <p className="text-[11px] text-navy-muted mt-0.5">DocuQuery milestone checkpoint due in 2 days.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-[1px] bg-gray-200"></div>

          {/* Student Avatar & Dropdown */}
          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2.5 p-1 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <img
                src={student.avatarUrl}
                alt={student.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-primary/20"
              />
              <div className="hidden md:flex flex-col text-left">
                <span className="text-xs font-semibold text-navy leading-none">
                  {student.name}
                </span>
                <span className="text-[11px] text-navy-muted mt-0.5 leading-none">
                  Student
                </span>
              </div>
              <ChevronDown className="w-4 h-4 text-navy-muted hidden md:inline" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-card-hover border border-cardBorder py-1.5 z-50 text-xs">
                <div className="px-3.5 py-2 border-b border-gray-100">
                  <p className="font-semibold text-navy">{student.name}</p>
                  <p className="text-navy-muted text-[11px]">{student.role}</p>
                </div>
                <button
                  onClick={() => { setProfileOpen(false); onNavigate?.('profile'); }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-navy hover:bg-gray-50 text-left"
                >
                  <User className="w-3.5 h-3.5 text-navy-muted" />
                  <span>My Profile</span>
                </button>
                <button
                  onClick={() => { setProfileOpen(false); onNavigate?.('settings'); }}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 text-navy hover:bg-gray-50 text-left"
                >
                  <Settings className="w-3.5 h-3.5 text-navy-muted" />
                  <span>Account Settings</span>
                </button>
                <div className="border-t border-gray-100 mt-1 pt-1">
                  <button
                    onClick={() => { setProfileOpen(false); }}
                    className="w-full flex items-center gap-2.5 px-3.5 py-2 text-red-600 hover:bg-red-50 text-left"
                  >
                    <LogOut className="w-3.5 h-3.5 text-red-500" />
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
