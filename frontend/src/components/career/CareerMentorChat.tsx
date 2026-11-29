import React, { useState } from 'react';
import { Bot, Send, Sparkles, User } from 'lucide-react';
import { ChatMessage } from '../../types/careerDiscovery';
import { StudentProfile } from '../../types/dashboard';

interface CareerMentorChatProps {
  student: StudentProfile;
  selectedCareerTitle?: string;
}

export const CareerMentorChat: React.FC<CareerMentorChatProps> = ({
  student,
  selectedCareerTitle
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'agent',
      text: `Hello ${student.name.split(' ')[0]}! I'm your personalised LockIn AI Career Mentor. I've analyzed your declared background and latest assessment scores. What questions or uncertainties do you have about choosing your career track?`,
      timestamp: 'Just now',
      suggestedPrompts: [
        "I'm interested in AI, but don't know whether to choose Data Science or Machine Learning.",
        "What career options are suitable for my current skills?",
        "What does a Cloud Engineer actually do?",
        "Can you compare Full Stack Development and AI/ML?",
        "I don't know what career I want. Can you help me explore?"
      ]
    }
  ]);

  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || input.trim();
    if (!text) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsTyping(true);

    // Contextual simulated response referencing student profile & career goal
    // (Ready for backend API endpoint integration: POST /api/agent/chat)
    setTimeout(() => {
      let replyText = '';
      const lower = text.toLowerCase();

      if (lower.includes('data science') || lower.includes('machine learning')) {
        replyText = `Great question, ${student.name.split(' ')[0]}! Data Science leans heavily into statistical modeling, hypothesis testing, and business analytics with tools like Pandas and SQL. In contrast, Machine Learning Engineering focuses on production architecture, training deep learning neural nets (PyTorch/Transformers), and MLOps deployment. Given your ${student.overallProgress}% readiness and React/backend experience, AI Full Stack or ML Engineering may give you the fastest leverage!`;
      } else if (lower.includes('current skills') || lower.includes('suitable')) {
        replyText = `Based on your profile, your strongest diagnosed skill is React (92%) alongside solid REST backend patterns. This makes you exceptionally qualified for the AI Full Stack Engineer track or Full Stack Developer path, while building your Vector Embeddings knowledge!`;
      } else if (lower.includes('cloud engineer')) {
        replyText = `A Cloud Engineer designs the foundational architecture on providers like AWS or GCP—handling virtual networks (VPCs), IAM security, automated Terraform provisioning, and container orchestration with Kubernetes.`;
      } else if (lower.includes('compare') || lower.includes('ai/ml')) {
        replyText = `Full Stack Developers focus on creating responsive end-to-end applications (React, Node, PostgreSQL). AI/ML Engineers specialize in the model pipeline itself (data pipelines, fine-tuning, latency optimization). Our 'AI Full Stack' track bridges both!`;
      } else {
        replyText = `I understand your perspective. Your profile shows 14 days of dedicated learning streak and solid frontend foundations. Let's explore your target goal: ${selectedCareerTitle || student.targetCareer}. Would you like to review typical entry-level projects or take an initial diagnostic skill assessment?`;
      }

      const agentMsg: ChatMessage = {
        id: `agent-${Date.now()}`,
        sender: 'agent',
        text: replyText,
        timestamp: 'Just now'
      };

      setMessages((prev) => [...prev, agentMsg]);
      setIsTyping(false);
    }, 700);
  };

  return (
    <div className="bg-darkBg-card rounded-xl border border-borderMuted p-5 flex flex-col h-[520px]">
      
      {/* Mentor Chat Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-borderMuted/80 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-tealAccent-subtle border border-tealAccent/30 flex items-center justify-center text-tealAccent">
            <Bot className="w-4 h-4 text-tealAccent" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="text-sm font-bold text-textPrimary tracking-tight">
                Personalised AI Career Agent
              </h2>
              <span className="w-2 h-2 rounded-full bg-tealAccent animate-pulse"></span>
            </div>
            <p className="text-[11px] text-textMuted">
              Shared career intelligence with context for {student.name}
            </p>
          </div>
        </div>

        <span className="text-[10px] font-semibold text-tealAccent bg-tealAccent-subtle/80 px-2.5 py-0.5 rounded border border-tealAccent/20">
          Target: {selectedCareerTitle || student.targetCareer}
        </span>
      </div>

      {/* Chat Messages Log */}
      <div className="flex-1 overflow-y-auto py-4 space-y-3.5 pr-1">
        {messages.map((msg) => {
          const isAgent = msg.sender === 'agent';

          return (
            <div key={msg.id} className={`flex gap-2.5 ${isAgent ? 'items-start' : 'items-start flex-row-reverse'}`}>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-xs ${
                  isAgent
                    ? 'bg-tealAccent-subtle text-tealAccent border border-tealAccent/30'
                    : 'bg-darkBg-elevated text-textPrimary border border-borderMuted'
                }`}
              >
                {isAgent ? <Bot className="w-3.5 h-3.5" /> : <User className="w-3.5 h-3.5" />}
              </div>

              <div className={`max-w-[85%] space-y-2 ${isAgent ? 'text-left' : 'text-right'}`}>
                <div
                  className={`p-3 rounded-xl text-xs leading-relaxed inline-block text-left ${
                    isAgent
                      ? 'bg-darkBg-elevated border border-borderMuted text-textPrimary'
                      : 'bg-tealAccent-subtle/90 border border-tealAccent/30 text-tealAccent'
                  }`}
                >
                  <p>{msg.text}</p>
                </div>

                {/* Suggested Prompts (if any) */}
                {msg.suggestedPrompts && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {msg.suggestedPrompts.map((prompt, i) => (
                      <button
                        key={i}
                        onClick={() => handleSendMessage(prompt)}
                        className="text-left text-[11px] px-2.5 py-1 rounded-lg bg-darkBg-elevated/70 hover:bg-tealAccent-subtle/60 text-textSecondary hover:text-tealAccent border border-borderMuted/70 hover:border-tealAccent/30 transition-colors"
                      >
                        💡 {prompt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-center gap-2 text-[11px] text-tealAccent italic pl-8">
            <Sparkles className="w-3.5 h-3.5 animate-spin" />
            <span>AI Mentor is analyzing your career question...</span>
          </div>
        )}
      </div>

      {/* Input Box */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="pt-3 border-t border-borderMuted/80 shrink-0 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask your AI Career Mentor about roles, skill trade-offs, or next steps..."
          className="flex-1 bg-darkBg-elevated text-xs text-textPrimary placeholder-textMuted px-3.5 py-2.5 rounded-xl border border-borderMuted focus:outline-none focus:border-tealAccent transition-colors"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="px-4 py-2.5 rounded-xl bg-tealAccent hover:bg-tealAccent-hover disabled:opacity-40 disabled:hover:bg-tealAccent text-darkBg-main font-bold text-xs transition-colors flex items-center gap-1.5 shrink-0"
        >
          <span>Send</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>

    </div>
  );
};
