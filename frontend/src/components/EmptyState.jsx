import React from 'react';

export const EmptyState = ({ message, actionText, onAction }) => {
  return (
    <div className="bg-card border border-border rounded-card p-8 text-center space-y-4 max-w-md mx-auto">
      <p className="text-sm text-muted">{message}</p>
      {actionText && onAction && (
        <button
          onClick={onAction}
          className="h-[44px] px-6 rounded-btn border border-border hover:border-teal text-text hover:text-teal font-semibold text-xs transition-colors"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};
