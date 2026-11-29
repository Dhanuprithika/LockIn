import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/Sidebar';
import { AssistantButton } from './components/AssistantButton';
import { AssistantPanel } from './components/AssistantPanel';

import { Landing } from './pages/Landing';
import { Onboarding } from './pages/Onboarding';
import { Home } from './pages/Home';
import { Careers } from './pages/Careers';
import { Assessment } from './pages/Assessment';
import { Roadmap } from './pages/Roadmap';

// Route Guard Layout
const AppLayout = () => {
  const { profile, isOfflineMode } = useApp();
  const location = useLocation();
  const [assistantOpen, setAssistantOpen] = useState(false);

  // 1. Landing Page on "/":
  // Shown only when no profile exists. If a profile exists, "/" redirects to "/home".
  if (location.pathname === '/') {
    if (profile) {
      return <Navigate to="/home" replace />;
    }
    return <Landing />;
  }

  // 2. Onboarding on "/onboarding":
  // If profile already exists, redirect to "/home". No sidebar or assistant on onboarding.
  if (location.pathname === '/onboarding') {
    if (profile) {
      return <Navigate to="/home" replace />;
    }
    return <Onboarding />;
  }

  // 3. For all other routes, require a profile (otherwise redirect to "/")
  if (!profile) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-bg text-text flex">
      {/* 1. Fixed Left Sidebar (240px desktop, bottom bar mobile) */}
      <Sidebar />

      {/* 2. Main Scrollable Content Area */}
      <main className="flex-1 md:pl-[240px] pb-24 md:pb-12 min-w-0 transition-all">
        {isOfflineMode && (
          <div className="px-6 sm:px-8 pt-4 pb-0 max-w-6xl mx-auto flex items-center justify-end">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-muted/10 text-amber-muted border border-amber-muted/30">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-muted"></span>
              Offline mode
            </span>
          </div>
        )}
        <div className="p-6 sm:p-8 max-w-6xl mx-auto">
          <Routes>
            <Route path="/home" element={<Home />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="*" element={<Navigate to="/home" replace />} />
          </Routes>
        </div>
      </main>

      {/* 3. Floating Assistant Button & Panel */}
      <AssistantButton
        isOpen={assistantOpen}
        onClick={() => setAssistantOpen(!assistantOpen)}
      />
      <AssistantPanel
        isOpen={assistantOpen}
        onClose={() => setAssistantOpen(false)}
      />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppLayout />
      </BrowserRouter>
    </AppProvider>
  );
}
