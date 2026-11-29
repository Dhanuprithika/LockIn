import React from 'react';

/**
 * Reusable PageHeader:
 * Left: title (28px, bold) + one muted line subtitle
 * Right: optional primary action
 */
export const PageHeader = ({ title, subtitle, action }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
      <div>
        <h1 className="text-[28px] font-bold text-text tracking-tight leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm text-muted mt-1 leading-normal">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};
