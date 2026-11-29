import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { mentorChat } from '../api/api';

/**
 * AssistantPanel:
 * 380px wide x 520px tall, card colour, border, radius 16px, anchored above the button.
 * On mobile (<768px): full screen.
 */
export const AssistantPanel = ({ isOpen, onClose }) => {
  const {
    profile,
    currentPage,
    chatHistory,
    addChatMessage,
    weeklyHours,
    timelineWeeks,
    targetRole,
    gaps,
    currentMilestone,
    completedTasks
  } = useApp();

  const navigate = useNavigate();
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeQuickReplies, setActiveQuickReplies] = useState([]);
  const messagesEndRef = useRef(null);

  // Default quick chips based on current page
  const pageQuickChips = {
    '/home': ["What should I do today?", "Summarise my progress", "Interview prep"],
    '/': ["What should I do today?", "Summarise my progress", "Interview prep"],
    '/careers': ["Why this match?", "Compare my top 2", "What will I learn?"],
    '/assessment': ["Give me a hint", "Explain this question", "How is this scored?"],
    '/roadmap': ["I'm stuck", "Explain this task", "Interview prep"]
  };

  useEffect(() => {
    setActiveQuickReplies(pageQuickChips[currentPage] || pageQuickChips['/home'] || pageQuickChips['/']);
  }, [currentPage]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, loading]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSend = async (textToSend) => {
    const query = textToSend || input.trim();
    if (!query || loading) return;

    addChatMessage('user', query);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const res = await mentorChat({
        message: query,
        context: {
          profile,
          currentPage,
          weeklyHours,
          timelineWeeks,
          targetRole,
          gaps,
          currentMilestone,
          completedTasks
        }
      });

      addChatMessage('assistant', res.reply);
      if (res.quickReplies?.length) {
        setActiveQuickReplies(res.quickReplies);
      }
      if (res.suggestAdapt) {
        // Attach special prompt inside history or show adapt button
      }
    } catch (e) {
      addChatMessage('assistant', 'Sorry, I encountered a temporary network delay. Please try asking again.');
    } finally {
      setLoading(false);
    }
  };

  const initialName = profile?.name ? profile.name.split(' ')[0] : 'there';
  const displayHistory = chatHistory.length > 0 ? chatHistory : [
    { role: 'assistant', text: `Hi ${initialName}! Ask me anything about your path.` }
  ];

  return (
    <div className="fixed bottom-24 right-6 w-full max-w-[380px] h-[520px] max-h-[calc(100vh-120px)] bg-card border border-border rounded-[16px] shadow-2xl flex flex-col z-50 overflow-hidden md:max-w-[380px] max-md:inset-0 max-md:max-w-none max-md:h-full max-md:rounded-none max-md:bottom-0 max-md:right-0">
      
      {/* Header */}
      <div className="px-5 py-4 border-b border-border flex items-center justify-between bg-card shrink-0">
        <div>
          <h3 className="text-sm font-bold text-text tracking-tight flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-teal" />
            <span>LOCKIN Mentor</span>
          </h3>
          <p className="text-[11px] text-muted">
            On: {currentPage === '/home' || currentPage === '/' ? 'Home' : currentPage.replace('/', '')}
          </p>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 rounded-lg text-muted hover:text-text hover:bg-border/60 transition-colors"
          aria-label="Close assistant"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Message Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
        {displayHistory.map((msg, idx) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={idx}
              className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] p-3 rounded-xl text-xs leading-relaxed ${
                  isUser
                    ? 'bg-teal-soft text-teal border border-teal/20'
                    : 'bg-card border border-border text-text'
                }`}
              >
                <p>{msg.text}</p>
                {/* Re-check button if suggestion */}
                {msg.text.includes('recalibrate') && (
                  <button
                    onClick={() => {
                      onClose();
                      navigate('/roadmap');
                    }}
                    className="mt-2 block px-2.5 py-1 text-[11px] font-bold text-teal border border-teal rounded hover:bg-teal-soft transition-colors"
                  >
                    Re-check my plan →
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-1.5 p-3 rounded-xl bg-card border border-border text-muted w-16">
            <span className="w-1.5 h-1.5 rounded-full bg-muted animate-pulse"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-muted animate-pulse delay-75"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-muted animate-pulse delay-150"></span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Chips & Input Row */}
      <div className="p-3 border-t border-border bg-card/80 shrink-0 space-y-2">
        {/* Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {activeQuickReplies.map((chip, idx) => (
            <button
              key={idx}
              type="button"
              disabled={loading}
              onClick={() => handleSend(chip)}
              className="text-[11px] px-2.5 py-1 rounded-full bg-border/60 hover:bg-teal-soft text-muted hover:text-teal border border-border whitespace-nowrap transition-colors"
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            placeholder="Ask your mentor..."
            className="flex-1 bg-border/40 text-xs text-text placeholder-muted px-3 py-2 rounded-btn border border-border focus:outline-none focus:border-teal transition-colors"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="w-8 h-8 rounded-btn bg-teal text-black flex items-center justify-center hover:bg-teal-hover disabled:opacity-40 transition-colors shrink-0"
            aria-label="Send message"
          >
            <Send className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </form>
      </div>

    </div>
  );
};
