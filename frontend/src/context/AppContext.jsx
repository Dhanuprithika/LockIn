import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { studentApi } from '../api/api';

const AppContext = createContext(null);
const STORAGE_KEY = 'lockin_state';
const USER_ID_KEY = 'lockin_user_id';

const DEFAULT_STATE = {
  profile: null, // { name, education, year, interests: [], skills: [{name, level}] }
  weeklyHours: 10,
  timelineWeeks: 12,
  targetRole: null,
  assessmentHistory: [], // [{ type: "initial"|"milestone", scores: {skill: number}, date }]
  gaps: { strong: [], weak: [], missing: [] },
  skillScores: [], // [{ skill, score, outOf, status }]
  roadmap: null, // { milestones: [...] }
  currentMilestone: 1,
  completedTasks: [],
  selectedProjects: {}, // { [milestoneId]: projectId }
  streak: 0,
  lastActiveDate: null,
  insight: '',
  currentPage: '/',
  chatHistory: [],
  recommendationsCache: null
};

export const AppProvider = ({ children }) => {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to parse saved state:', e);
    }
    return DEFAULT_STATE;
  });

  const [userId, setUserId] = useState(() => {
    try {
      return localStorage.getItem(USER_ID_KEY) || null;
    } catch {
      return null;
    }
  });

  const [isOfflineMode, setIsOfflineMode] = useState(false);

  // Track whether initial hydration from backend has completed or was attempted
  const hasHydratedRef = useRef(false);
  const debounceTimerRef = useRef(null);

  // Check backend health & offline mode
  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data && (data.gemini === 'offline_fallback' || !data.ok)) {
          setIsOfflineMode(true);
        } else {
          setIsOfflineMode(false);
        }
      })
      .catch(() => {
        setIsOfflineMode(true);
      });
  }, []);

  // 1. On App Load: if userId exists, hydrate from GET /api/student/:id
  useEffect(() => {
    if (hasHydratedRef.current) return;
    hasHydratedRef.current = true;

    const currentUserId = localStorage.getItem(USER_ID_KEY);
    if (!currentUserId) return;

    studentApi.getStudent(currentUserId).then((res) => {
      if (res && res.state) {
        setState((prev) => ({
          ...prev,
          ...res.state
        }));
        // Update localStorage to match backend
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, ...res.state }));
        } catch {}
      }
    }).catch(() => {
      // Silently fall back to localStorage
    });
  }, []);

  // 2. Persist state changes: immediately to localStorage, debounced 800ms to backend
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to persist state:', e);
    }

    const currentUserId = userId || localStorage.getItem(USER_ID_KEY);
    if (currentUserId && state.profile) {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = setTimeout(() => {
        studentApi.updateState(currentUserId, state).catch(() => {});
      }, 800);
    }

    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [state, userId]);

  // Streak update logic
  const recordActivity = () => {
    const today = new Date().toISOString().split('T')[0];
    setState((prev) => {
      if (!prev.lastActiveDate) {
        return { ...prev, streak: 1, lastActiveDate: today };
      }
      if (prev.lastActiveDate === today) {
        return prev;
      }
      const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
      if (prev.lastActiveDate === yesterday) {
        return { ...prev, streak: prev.streak + 1, lastActiveDate: today };
      }
      return { ...prev, streak: 1, lastActiveDate: today };
    });
  };

  const updateProfile = (profileData) => {
    // Check if we need to initialize userId on finish of onboarding
    let activeId = userId || localStorage.getItem(USER_ID_KEY);
    if (!activeId) {
      try {
        activeId = typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : 'user_' + Date.now() + '_' + Math.random().toString(36).substring(2, 9);
      } catch {
        activeId = 'user_' + Date.now();
      }
      try {
        localStorage.setItem(USER_ID_KEY, activeId);
      } catch {}
      setUserId(activeId);
    }

    const nextState = {
      ...state,
      profile: profileData,
      weeklyHours: profileData.weeklyHours || state.weeklyHours,
      timelineWeeks: profileData.timelineWeeks || state.timelineWeeks,
      targetRole: profileData.targetRole !== undefined ? profileData.targetRole : state.targetRole
    };

    setState(nextState);
    recordActivity();

    // Call POST /api/student to upsert student in db
    studentApi.upsertStudent(activeId, profileData.name || '', nextState).catch(() => {});
  };

  const setTargetRole = (role) => {
    setState((prev) => ({ ...prev, targetRole: role }));
    recordActivity();
  };

  const setAssessmentResults = ({ skillScores, gaps, insight, overallScore, askedIds = [] }) => {
    const scores = skillScores.reduce((acc, curr) => ({ ...acc, [curr.skill]: curr.score }), {});
    const newEntry = {
      type: 'initial',
      scores,
      overallScore,
      askedIds,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setState((prev) => ({
      ...prev,
      skillScores,
      gaps,
      insight,
      assessmentHistory: [newEntry, ...prev.assessmentHistory]
    }));
    recordActivity();

    // Call POST /api/student/:id/assessment to save in SQLite db
    const activeId = userId || localStorage.getItem(USER_ID_KEY);
    if (activeId) {
      studentApi.saveAssessment(activeId, {
        type: 'initial',
        scores: { ...scores, overallScore },
        askedQuestions: askedIds
      }).catch(() => {});
    }
  };

  const setRoadmap = (roadmap) => {
    setState((prev) => ({ ...prev, roadmap }));
  };

  const toggleTask = (taskId) => {
    setState((prev) => {
      const exists = prev.completedTasks.includes(taskId);
      const newTasks = exists
        ? prev.completedTasks.filter((id) => id !== taskId)
        : [...prev.completedTasks, taskId];
      return { ...prev, completedTasks: newTasks };
    });
    recordActivity();
  };

  const selectProject = (milestoneId, projectId) => {
    setState((prev) => ({
      ...prev,
      selectedProjects: { ...prev.selectedProjects, [milestoneId]: projectId }
    }));
    recordActivity();
  };

  const completeMilestoneCheck = ({ miniScore, updatedGaps, insight }) => {
    const scores = { checkScore: miniScore };
    const newEntry = {
      type: 'milestone',
      scores,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    setState((prev) => {
      const nextMilestoneNum = prev.currentMilestone + 1;
      let updatedRoadmap = prev.roadmap;
      if (prev.roadmap?.milestones) {
        updatedRoadmap = {
          ...prev.roadmap,
          milestones: prev.roadmap.milestones.map((m) => {
            if (m.number === prev.currentMilestone) {
              return { ...m, status: 'completed' };
            }
            if (m.number === nextMilestoneNum) {
              return { ...m, status: 'current', isRecentlyUpdated: true };
            }
            return { ...m, isRecentlyUpdated: true };
          })
        };
      }

      return {
        ...prev,
        currentMilestone: nextMilestoneNum,
        roadmap: updatedRoadmap,
        gaps: updatedGaps || prev.gaps,
        insight: insight || prev.insight,
        assessmentHistory: [newEntry, ...prev.assessmentHistory]
      };
    });
    recordActivity();

    // Call POST /api/student/:id/assessment
    const activeId = userId || localStorage.getItem(USER_ID_KEY);
    if (activeId) {
      studentApi.saveAssessment(activeId, {
        type: 'milestone',
        scores,
        askedQuestions: []
      }).catch(() => {});
    }
  };

  const setCurrentPage = (page) => {
    setState((prev) => (prev.currentPage === page ? prev : { ...prev, currentPage: page }));
  };

  const addChatMessage = (role, text) => {
    setState((prev) => ({
      ...prev,
      chatHistory: [...prev.chatHistory, { role, text }]
    }));
  };

  const setRecommendationsCache = (recs) => {
    setState((prev) => ({ ...prev, recommendationsCache: recs }));
  };

  const resetProfile = () => {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(USER_ID_KEY);
    setUserId(null);
    setState(DEFAULT_STATE);
  };

  return (
    <AppContext.Provider
      value={{
        ...state,
        userId,
        isOfflineMode,
        setIsOfflineMode,
        updateProfile,
        setTargetRole,
        setAssessmentResults,
        setRoadmap,
        toggleTask,
        selectProject,
        completeMilestoneCheck,
        setCurrentPage,
        addChatMessage,
        setRecommendationsCache,
        resetProfile,
        recordActivity
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
