import React from 'react';

/**
 * Reusable StatCard:
 * Exactly 2 text sizes per card:
 * - small muted label on top
 * - BIG value below (teal if isKey is true)
 */
export const StatCard = ({ label, value, isKey = false, onClick, className = '' }) => {
  return (
    <div
      onClick={onClick}
      className={`bg-card border border-border rounded-card p-6 flex flex-col justify-between ${
        onClick ? 'cursor-pointer card-hover' : ''
      } ${className}`}
    >
      <span className="text-xs text-muted font-medium uppercase tracking-wider block">
        {label}
      </span>
      <div className={`text-2xl sm:text-3xl font-bold mt-2 truncate ${isKey ? 'text-teal' : 'text-text'}`}>
        {value}
      </div>
    </div>
  );
};
