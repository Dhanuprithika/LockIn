import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { MilestoneCard } from '../components/MilestoneCard';
import { EmptyState } from '../components/EmptyState';
import { QuestionCard } from '../components/QuestionCard';
import { LoadingState } from '../components/LoadingState';
import { adaptRoadmap } from '../api/api';
import { X, Sparkles, Check } from 'lucide-react';

export const Roadmap = () => {
  const navigate = useNavigate();
  const {
    roadmap,
    targetRole,
    timelineWeeks,
    weeklyHours,
    currentMilestone,
    completedTasks,
    toggleTask,
    selectedProjects,
    selectProject,
    completeMilestoneCheck,
    setCurrentPage
  } = useApp();

  useEffect(() => {
    setCurrentPage('/roadmap');
  }, [setCurrentPage]);

  // Milestone Check Modal State
  const [isCheckModalOpen, setIsCheckModalOpen] = useState(false);
  const [checkQuestions] = useState([
    {
      id: 'mq1',
      skill: 'Python',
      question: 'What is the primary benefit of Python generators over returning lists?',
      options: ['Generators yield values lazily saving memory', 'Generators are always faster than loops', 'Generators compile to C automatically', 'Generators prevent syntax errors'],
      correctIndex: 0
    },
    {
      id: 'mq2',
      skill: 'Statistics',
      question: 'Which metric measures the dispersion of a dataset relative to its mean?',
      options: ['Standard Deviation', 'Median', 'Mode', 'Kurtosis'],
      correctIndex: 0
    },
    {
      id: 'mq3',
      skill: 'SQL',
      question: 'Which index type is default for primary key columns in relational engines?',
      options: ['B-Tree Index', 'Bitmap Index', 'Hash Index', 'Full-text Index'],
      correctIndex: 0
    }
  ]);
  const [checkIndex, setCheckIndex] = useState(0);
  const [checkAnswers, setCheckAnswers] = useState({});
  const [checkLoading, setCheckLoading] = useState(false);
  const [checkResult, setCheckResult] = useState(null);

  const handleOpenCheckModal = () => {
    setCheckIndex(0);
    setCheckAnswers({});
    setCheckResult(null);
    setIsCheckModalOpen(true);
  };

  const handleFinishCheck = async () => {
    setCheckLoading(true);
    let correct = 0;
    checkQuestions.forEach((q) => {
      if (checkAnswers[q.id] === q.correctIndex) correct++;
    });

    try {
      const res = await adaptRoadmap({ targetRole }, correct);
      setCheckResult({
        score: correct,
        total: checkQuestions.length,
        changes: res.changes
      });
      completeMilestoneCheck({
        miniScore: correct,
        updatedGaps: res.updatedGaps,
        insight: res.insight
      });
    } catch (e) {
      console.error(e);
    } finally {
      setCheckLoading(false);
    }
  };

  if (!roadmap || !roadmap.milestones?.length) {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Roadmap"
          subtitle={targetRole ? `${targetRole} - ${timelineWeeks} weeks - ${weeklyHours} hrs/week` : 'Personalised learning path'}
        />
        <EmptyState
          message="No roadmap yet."
          actionText="Take the assessment"
          onAction={() => navigate('/assessment')}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* PageHeader */}
      <PageHeader
        title="Roadmap"
        subtitle={`${targetRole} - ${timelineWeeks} weeks - ${weeklyHours} hrs/week`}
      />

      {/* MILESTONE LIST: Vertical line connecting circular markers */}
      <div className="relative space-y-6 before:absolute before:left-[10px] before:top-4 before:bottom-4 before:w-[1px] before:bg-border">
        {roadmap.milestones.map((m) => {
          const isCompleted = m.number < currentMilestone;
          const isCurrent = m.number === currentMilestone;
          const isUpcoming = m.number > currentMilestone;

          return (
            <MilestoneCard
              key={m.id}
              milestone={m}
              isCompleted={isCompleted}
              isCurrent={isCurrent}
              isUpcoming={isUpcoming}
              completedTasks={completedTasks}
              onToggleTask={toggleTask}
              selectedProjectId={selectedProjects[m.id]}
              onSelectProject={selectProject}
              onOpenCheckModal={handleOpenCheckModal}
            />
          );
        })}
      </div>

      {/* MILESTONE CHECK MODAL */}
      {isCheckModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs">
          <div className="w-full max-w-[520px] bg-card border border-border rounded-card p-6 space-y-6 relative max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal" />
                <h3 className="text-sm font-bold text-text">Milestone Check</h3>
              </div>
              <button
                onClick={() => setIsCheckModalOpen(false)}
                className="text-muted hover:text-text p-1"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {checkLoading && <LoadingState message="Updating your roadmap..." />}

            {!checkLoading && !checkResult && (
              <div className="space-y-5">
                {/* Dots indicator */}
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted">
                    Question {checkIndex + 1} of {checkQuestions.length}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {checkQuestions.map((q, idx) => (
                      <span
                        key={q.id}
                        className={`text-sm leading-none ${
                          checkAnswers[q.id] !== undefined
                            ? 'text-teal'
                            : checkIndex === idx
                            ? 'text-teal animate-pulse'
                            : 'text-border'
                        }`}
                      >
                        ●
                      </span>
                    ))}
                  </div>
                </div>

                <QuestionCard
                  question={checkQuestions[checkIndex]?.question}
                  options={checkQuestions[checkIndex]?.options}
                  selectedIndex={checkAnswers[checkQuestions[checkIndex]?.id]}
                  onSelectOption={(opt) => {
                    setCheckAnswers({
                      ...checkAnswers,
                      [checkQuestions[checkIndex]?.id]: opt
                    });
                  }}
                />

                <div className="flex justify-between pt-2">
                  <button
                    disabled={checkIndex === 0}
                    onClick={() => setCheckIndex(checkIndex - 1)}
                    className="h-10 px-4 rounded-btn border border-border text-xs text-text disabled:opacity-30"
                  >
                    Back
                  </button>

                  {checkIndex < checkQuestions.length - 1 ? (
                    <button
                      disabled={checkAnswers[checkQuestions[checkIndex]?.id] === undefined}
                      onClick={() => setCheckIndex(checkIndex + 1)}
                      className="h-10 px-5 rounded-btn bg-teal text-black font-bold text-xs hover:bg-teal-hover disabled:opacity-40"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      disabled={checkAnswers[checkQuestions[checkIndex]?.id] === undefined}
                      onClick={handleFinishCheck}
                      className="h-10 px-5 rounded-btn bg-teal text-black font-bold text-xs hover:bg-teal-hover disabled:opacity-40"
                    >
                      Finish
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Check Result Card */}
            {!checkLoading && checkResult && (
              <div className="space-y-6 text-center">
                <div className="p-4 bg-bg rounded-xl border border-border">
                  <span className="text-xs text-muted uppercase font-bold block">
                    Score
                  </span>
                  <div className="text-3xl font-bold text-teal mt-1">
                    {checkResult.score}/{checkResult.total}
                  </div>
                </div>

                <div className="text-left space-y-2">
                  <span className="text-xs font-bold text-text uppercase tracking-wider block">
                    What changed
                  </span>
                  <ul className="space-y-1.5 text-xs text-muted">
                    {checkResult.changes?.map((ch, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-teal text-sm leading-none">•</span>
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => setIsCheckModalOpen(false)}
                  className="w-full h-[44px] rounded-btn bg-teal text-black font-bold text-xs hover:bg-teal-hover transition-colors"
                >
                  View updated roadmap
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
};
