import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PageHeader } from '../components/PageHeader';
import { QuestionCard } from '../components/QuestionCard';
import { StatusChip } from '../components/StatusChip';
import { LoadingState } from '../components/LoadingState';
import { EmptyState } from '../components/EmptyState';
import { generateAssessment, analyseGaps, generateRoadmap, adaptRoadmap } from '../api/api';

export const Assessment = () => {
  const navigate = useNavigate();
  const {
    targetRole,
    roadmap,
    assessmentHistory,
    setAssessmentResults,
    setRoadmap,
    setCurrentPage,
    profile,
    weeklyHours,
    timelineWeeks
  } = useApp();

  useEffect(() => {
    setCurrentPage('/assessment');
  }, [setCurrentPage]);

  // Views: 'start' | 'quiz' | 'results'
  const [view, setView] = useState('start');
  const [loading, setLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');

  // Quiz state
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});

  // Results state
  const [resultsData, setResultsData] = useState(null);

  const lastTaken = assessmentHistory?.find((h) => h.type === 'initial');

  const handleStartQuiz = async () => {
    setLoading(true);
    setLoadingMessage('Preparing your questions...');
    try {
      const res = await generateAssessment({ targetRole, assessmentHistory }, 10);
      setQuestions(res.questions);
      setCurrentIndex(0);
      setUserAnswers({});
      setView('quiz');
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (optionIndex) => {
    setUserAnswers({
      ...userAnswers,
      [questions[currentIndex].id]: optionIndex
    });
  };

  const handleNextQuestion = async () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Finished all 10 questions -> Analyze Gaps
      setLoading(true);
      setLoadingMessage('Analysing your answers...');
      try {
        const analysis = await analyseGaps(
          { targetRole, profile },
          questions,
          userAnswers
        );
        const askedIds = questions.map((q) => q.id);
        setResultsData(analysis);
        setAssessmentResults({ ...analysis, askedIds });
        setView('results');
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleUpdateRoadmap = async () => {
    setLoading(true);
    setLoadingMessage('Generating your personalized adaptive roadmap...');
    try {
      if (!roadmap) {
        const res = await generateRoadmap({
          targetRole,
          weeklyHours,
          timelineWeeks,
          gaps: resultsData?.gaps
        });
        setRoadmap(res.roadmap);
      } else {
        await adaptRoadmap({ targetRole });
      }
      navigate('/roadmap');
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleRetake = () => {
    setView('start');
    setCurrentIndex(0);
    setUserAnswers({});
  };

  // If no target role picked
  if (!targetRole && view === 'start') {
    return (
      <div className="space-y-6">
        <PageHeader
          title="Assessment"
          subtitle="10 questions. No timer. Hints available from the assistant."
        />
        <EmptyState
          message="Pick a career first to generate custom questions."
          actionText="Go to Careers"
          onAction={() => navigate('/careers')}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Assessment"
        subtitle="10 questions. No timer. Hints available from the assistant."
      />

      {loading && <LoadingState message={loadingMessage} />}

      {!loading && (
        <>
          {/* VIEW 1: START */}
          {view === 'start' && (
            <div className="max-w-xl mx-auto bg-card border border-border rounded-card p-8 text-center space-y-6">
              <div>
                <span className="text-xs text-muted uppercase font-bold tracking-wider block">
                  Target Assessment
                </span>
                <h2 className="text-3xl font-bold text-teal mt-1">
                  {targetRole}
                </h2>
                <p className="text-xs text-muted mt-2">
                  10 questions based on your skills.
                </p>
              </div>

              <button
                onClick={handleStartQuiz}
                className="h-[44px] px-8 rounded-btn bg-teal text-black font-bold text-xs hover:bg-teal-hover transition-colors inline-flex items-center gap-2"
              >
                <span>Start assessment</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {lastTaken && (
                <p className="text-xs text-muted">
                  Last taken {lastTaken.date}
                </p>
              )}
            </div>
          )}

          {/* VIEW 2: QUIZ (one question per screen) */}
          {view === 'quiz' && questions.length > 0 && (
            <div className="max-w-2xl mx-auto space-y-6">
              {/* Top row: left "Question 3 / 10", right skill chip, under it 10 dots */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted font-medium">
                    Question {currentIndex + 1} / {questions.length}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded bg-border text-muted">
                    {questions[currentIndex]?.skill}
                  </span>
                </div>

                {/* 10 dots progress (filled for done, teal ring for current, ○ for upcoming) */}
                <div className="flex items-center gap-2">
                  {questions.map((q, idx) => {
                    const isDone = userAnswers[q.id] !== undefined;
                    const isCurrent = currentIndex === idx;

                    return (
                      <span
                        key={q.id}
                        className={`text-sm leading-none transition-colors ${
                          isDone
                            ? 'text-teal'
                            : isCurrent
                            ? 'text-teal animate-pulse ring-2 ring-teal/30 rounded-full'
                            : 'text-border'
                        }`}
                      >
                        ●
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* QuestionCard */}
              <QuestionCard
                question={questions[currentIndex]?.question}
                options={questions[currentIndex]?.options}
                selectedIndex={userAnswers[questions[currentIndex]?.id]}
                onSelectOption={handleSelectOption}
              />

              {/* Bottom Nav: Back & Next */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex(currentIndex - 1)}
                  className="h-[44px] px-5 rounded-btn border border-border text-xs font-semibold text-text hover:bg-border/40 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                >
                  Back
                </button>

                <button
                  type="button"
                  disabled={userAnswers[questions[currentIndex]?.id] === undefined}
                  onClick={handleNextQuestion}
                  className="h-[44px] px-6 rounded-btn bg-teal text-black font-bold text-xs hover:bg-teal-hover disabled:opacity-40 disabled:hover:bg-teal transition-colors"
                >
                  {currentIndex === questions.length - 1 ? 'See results' : 'Next'}
                </button>
              </div>
            </div>
          )}

          {/* VIEW 3: RESULTS (Gap Analysis) */}
          {view === 'results' && resultsData && (
            <div className="max-w-2xl mx-auto space-y-6">
              {/* Top BIG score */}
              <div className="bg-card border border-border rounded-card p-6 text-center">
                <span className="text-xs text-muted uppercase font-bold tracking-wider block">
                  Overall
                </span>
                <div className="text-4xl font-bold text-teal mt-1">
                  {resultsData.overallScore}/10
                </div>
              </div>

              {/* Grid of SkillScoreCards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(resultsData.skillScores || []).map((s, idx) => (
                  <div
                    key={idx}
                    className="bg-card border border-border rounded-card p-5 flex flex-col justify-between space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted font-semibold">{s.skill}</span>
                      <StatusChip status={s.status} />
                    </div>
                    <div className="text-2xl font-bold text-text">
                      {s.score}/{s.outOf}
                    </div>
                  </div>
                ))}
              </div>

              {/* Two-line AI summary card */}
              <div className="bg-card border border-border rounded-card p-5 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-teal shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-text leading-relaxed">
                  {resultsData.summary}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <button
                  onClick={handleRetake}
                  className="h-[44px] px-5 rounded-btn border border-border text-xs font-semibold text-text hover:bg-border/40 transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake</span>
                </button>

                <button
                  onClick={handleUpdateRoadmap}
                  className="h-[44px] px-6 rounded-btn bg-teal text-black font-bold text-xs hover:bg-teal-hover transition-colors flex items-center justify-center gap-2"
                >
                  <span>Update my roadmap</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};
