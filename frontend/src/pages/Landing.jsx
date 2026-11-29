import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, ClipboardCheck, Map, RefreshCw } from 'lucide-react';

export const Landing = () => {
  const navigate = useNavigate();

  const handleScrollToFeatures = () => {
    const section = document.getElementById('how-it-works');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const steps = [
    {
      icon: Compass,
      title: 'Discover',
      desc: 'AI matches careers to your profile'
    },
    {
      icon: ClipboardCheck,
      title: 'Assess',
      desc: 'Find your real skill gaps'
    },
    {
      icon: Map,
      title: 'Plan',
      desc: 'A roadmap that fits your hours'
    },
    {
      icon: RefreshCw,
      title: 'Adapt',
      desc: 'It rewrites itself as you improve'
    }
  ];

  return (
    <div className="min-h-screen bg-bg text-text flex flex-col justify-between selection:bg-teal selection:text-black">
      {/* 1. Nav */}
      <header className="px-6 sm:px-12 py-6 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-[2px] text-teal">LOCKIN</span>
        </div>
        <button
          onClick={() => navigate('/onboarding')}
          className="h-10 px-5 rounded-btn bg-teal text-black font-bold text-xs hover:bg-teal-hover transition-colors"
        >
          Get started
        </button>
      </header>

      {/* 2. Hero Section */}
      <main className="flex-1 flex flex-col justify-center items-center text-center px-6 sm:px-12 py-16 sm:py-24 max-w-4xl mx-auto space-y-6">
        <h1 className="text-4xl sm:text-6xl font-bold text-text tracking-tight leading-tight">
          From career confusion to a clear path.
        </h1>
        <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed">
          Discover your career, find your skill gaps, and get a roadmap that adapts as you grow.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
          <button
            onClick={() => navigate('/onboarding')}
            className="w-full sm:w-auto h-12 px-8 rounded-btn bg-teal text-black font-bold text-sm hover:bg-teal-hover transition-colors"
          >
            Get started
          </button>
          <button
            onClick={handleScrollToFeatures}
            className="w-full sm:w-auto h-12 px-8 rounded-btn border border-border text-text font-semibold text-sm hover:border-teal hover:text-teal transition-colors"
          >
            See how it works
          </button>
        </div>
      </main>

      {/* 3. "How it works" */}
      <section id="how-it-works" className="px-6 sm:px-12 py-16 border-t border-border bg-card/40">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center">
            <span className="text-xs uppercase font-bold tracking-widest text-teal block mb-1">
              How it works
            </span>
            <h2 className="text-2xl font-bold text-text">Four simple steps to mastery</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  className="bg-card border border-border rounded-card p-6 flex flex-col justify-between space-y-4 hover:border-teal/40 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-teal-soft text-teal flex items-center justify-center">
                    <Icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-text">{step.title}</h3>
                    <p className="text-xs text-muted mt-1 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Footer */}
      <footer className="px-6 sm:px-12 py-8 border-t border-border text-center">
        <p className="text-xs text-muted">
          Built for the Build Your Career AI Hackathon.
        </p>
      </footer>
    </div>
  );
};
