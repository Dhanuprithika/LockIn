import React from 'react';
import { Loader2 } from 'lucide-react';

export const LoadingState = ({ message = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center space-y-3">
      <Loader2 className="w-6 h-6 text-teal animate-spin" />
      <p className="text-xs text-muted font-medium">{message}</p>
    </div>
  );
};
