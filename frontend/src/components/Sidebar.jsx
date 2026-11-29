import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutGrid, Compass, ClipboardCheck, Map } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Sidebar = () => {
  const { profile, resetProfile } = useApp();

  const navItems = [
    { label: 'Home', path: '/home', icon: LayoutGrid },
    { label: 'Careers', path: '/careers', icon: Compass },
    { label: 'Assessment', path: '/assessment', icon: ClipboardCheck },
    { label: 'Roadmap', path: '/roadmap', icon: Map },
  ];

  const handleReset = () => {
    if (window.confirm('Are you sure you want to reset your profile and restart onboarding?')) {
      resetProfile();
      window.location.href = '/onboarding';
    }
  };

  const initial = profile?.name ? profile.name.charAt(0).toUpperCase() : 'U';

  return (
    <>
      {/* Desktop Sidebar (240px fixed) */}
      <aside className="hidden md:flex fixed top-0 bottom-0 left-0 w-[240px] bg-card border-r border-border flex-col justify-between z-30">
        <div>
          {/* Logo & Tagline */}
          <div className="p-6 border-b border-border">
            <h1 className="text-xl font-bold tracking-[2px] text-teal">LOCKIN</h1>
            <p className="text-xs text-muted mt-0.5">Your goals. Your pace.</p>
          </div>

          {/* Navigation Links */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/home'}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-3 rounded-lg text-xs font-medium transition-colors ${
                      isActive
                        ? 'text-teal bg-teal-soft border-l-2 border-teal'
                        : 'text-muted hover:text-text hover:bg-border/40'
                    }`
                  }
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* User Block & Reset */}
        <div className="p-4 border-t border-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-teal-soft text-teal font-bold flex items-center justify-center shrink-0 text-xs">
                {initial}
              </div>
              <div className="truncate">
                <p className="text-xs font-semibold text-text truncate">{profile?.name || 'Student'}</p>
              </div>
            </div>
            <button
              onClick={handleReset}
              className="text-[10px] text-muted hover:text-amber-muted transition-colors shrink-0 underline"
              title="Reset profile and clear data"
            >
              Reset
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Tab Bar (<768px) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-card border-t border-border flex items-center justify-around z-30 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/home'}
              className={({ isActive }) =>
                `flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-lg transition-colors ${
                  isActive ? 'text-teal' : 'text-muted'
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>
    </>
  );
};
