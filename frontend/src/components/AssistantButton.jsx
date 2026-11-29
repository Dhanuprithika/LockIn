import React from 'react';
import { MessageCircle } from 'lucide-react';

/**
 * AssistantButton:
 * 56px teal circle, bottom-right (24px offset), icon lucide MessageCircle (black).
 * Soft teal glow only on hover.
 */
export const AssistantButton = ({ onClick, isOpen }) => {
  return (
    <button
      onClick={onClick}
      className={`fixed bottom-6 right-6 w-14 h-14 rounded-full bg-teal text-black flex items-center justify-center shadow-lg transition-all z-40 hover:shadow-[0_0_20px_rgba(20,184,166,0.6)] ${
        isOpen ? 'scale-95 opacity-80' : 'scale-100'
      }`}
      aria-label="Open LockIn AI Mentor"
    >
      <MessageCircle className="w-6 h-6 stroke-[2.5]" />
    </button>
  );
};
