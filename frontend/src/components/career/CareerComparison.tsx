import React, { useState } from 'react';
import { Scale } from 'lucide-react';
import { CareerRole } from '../../types/careerDiscovery';

interface CareerComparisonProps {
  careers: CareerRole[];
  onSelectCareer: (career: CareerRole) => void;
}

export const CareerComparison: React.FC<CareerComparisonProps> = ({
  careers,
  onSelectCareer,
}) => {
  // Pre-filter to supported engineering roles for rich comparison
  const supportedRoles = careers.filter((c) => c.isMvpSupported);

  const [careerIdA, setCareerIdA] = useState<string>(
    supportedRoles[0]?.id || 'ai-fullstack-engineer'
  );
  const [careerIdB, setCareerIdB] = useState<string>(
    supportedRoles[4]?.id || 'ai-ml-engineer'
  );

  const roleA = supportedRoles.find((c) => c.id === careerIdA) || supportedRoles[0];
  const roleB = supportedRoles.find((c) => c.id === careerIdB) || supportedRoles[1];

  return (
    <div className="bg-darkBg-card rounded-xl p-5 border border-borderMuted">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Scale className="w-4 h-4 text-tealAccent" />
          <h2 className="text-sm font-bold text-textPrimary tracking-tight">
            Career Comparison Tool
          </h2>
        </div>
        <span className="text-[10px] text-textMuted font-medium">
          Compare Engineering Roles
        </span>
      </div>

      {/* Role Selectors */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="text-[10px] uppercase font-bold text-tealAccent tracking-wider block mb-1">
            Career 1
          </label>
          <select
            value={careerIdA}
            onChange={(e) => setCareerIdA(e.target.value)}
            className="w-full bg-darkBg-elevated text-textPrimary text-xs px-3 py-2 rounded-lg border border-borderMuted focus:outline-none focus:border-tealAccent"
          >
            {supportedRoles.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-[10px] uppercase font-bold text-textMuted tracking-wider block mb-1">
            Career 2
          </label>
          <select
            value={careerIdB}
            onChange={(e) => setCareerIdB(e.target.value)}
            className="w-full bg-darkBg-elevated text-textPrimary text-xs px-3 py-2 rounded-lg border border-borderMuted focus:outline-none focus:border-tealAccent"
          >
            {supportedRoles.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Side-by-Side Comparison Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        
        {/* Card A */}
        <div className="p-4 rounded-xl bg-darkBg-elevated border border-borderMuted/80 space-y-3.5">
          <div className="flex items-center justify-between pb-2 border-b border-borderMuted/60">
            <h3 className="font-bold text-sm text-textPrimary">{roleA.title}</h3>
            <button
              onClick={() => onSelectCareer(roleA)}
              className="text-[10px] font-bold text-tealAccent bg-tealAccent-subtle/80 px-2 py-1 rounded hover:bg-tealAccent-subtle transition-colors"
            >
              Choose Target
            </button>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-textMuted block mb-1">
              Core Responsibilities
            </span>
            <ul className="space-y-1 text-textSecondary text-[11px]">
              {roleA.responsibilities?.slice(0, 3).map((r, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-tealAccent">•</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-textMuted block mb-1">
              Primary Technologies
            </span>
            <div className="flex flex-wrap gap-1">
              {roleA.toolsAndTech?.map((t, i) => (
                <span key={i} className="px-1.5 py-0.5 rounded bg-darkBg-main text-textPrimary border border-borderMuted text-[10px]">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-textMuted block mb-1">
              Career Progression
            </span>
            <p className="text-[11px] text-textSecondary">
              {roleA.careerProgression?.join(' → ')}
            </p>
          </div>
        </div>

        {/* Card B */}
        <div className="p-4 rounded-xl bg-darkBg-elevated border border-borderMuted/80 space-y-3.5">
          <div className="flex items-center justify-between pb-2 border-b border-borderMuted/60">
            <h3 className="font-bold text-sm text-textPrimary">{roleB.title}</h3>
            <button
              onClick={() => onSelectCareer(roleB)}
              className="text-[10px] font-bold text-tealAccent bg-tealAccent-subtle/80 px-2 py-1 rounded hover:bg-tealAccent-subtle transition-colors"
            >
              Choose Target
            </button>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-textMuted block mb-1">
              Core Responsibilities
            </span>
            <ul className="space-y-1 text-textSecondary text-[11px]">
              {roleB.responsibilities?.slice(0, 3).map((r, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-tealAccent">•</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-textMuted block mb-1">
              Primary Technologies
            </span>
            <div className="flex flex-wrap gap-1">
              {roleB.toolsAndTech?.map((t, i) => (
                <span key={i} className="px-1.5 py-0.5 rounded bg-darkBg-main text-textPrimary border border-borderMuted text-[10px]">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase font-bold text-textMuted block mb-1">
              Career Progression
            </span>
            <p className="text-[11px] text-textSecondary">
              {roleB.careerProgression?.join(' → ')}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
