import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { X } from 'lucide-react';

const SUGGESTED_SKILLS = [
  'Python', 'JavaScript', 'HTML', 'CSS', 'Java', 'C++',
  'SQL', 'React', 'Git', 'Node.js', 'Statistics', 'Linux'
];

const INTEREST_CHIPS = [
  'Artificial Intelligence', 'Web Development', 'Data', 'Cloud',
  'Cybersecurity', 'Problem Solving', 'Mobile Apps', 'Automation'
];

const CAREER_GOALS = [
  'Not sure yet',
  'Full Stack Developer',
  'AI/ML Engineer',
  'Data Scientist',
  'Data Engineer',
  'Cloud/DevOps Engineer',
  'Cybersecurity Analyst'
];

const TIMELINE_OPTIONS = [4, 8, 12, 16];

export const Onboarding = () => {
  const navigate = useNavigate();
  const { updateProfile } = useApp();

  const [step, setStep] = useState(1);

  // Form State
  const [name, setName] = useState('');
  const [education, setEducation] = useState('B.Tech');
  const [year, setYear] = useState('3rd Year');

  const [skillSearch, setSkillSearch] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([
    { name: 'Python', level: 'Beginner' }
  ]);

  const [selectedInterests, setSelectedInterests] = useState([
    'Artificial Intelligence', 'Web Development', 'Problem Solving'
  ]);

  const [hoursPerWeek, setHoursPerWeek] = useState(10);
  const [timelineWeeks, setTimelineWeeks] = useState(12);
  const [careerGoal, setCareerGoal] = useState('Not sure yet');

  // Step 1 Validation
  const isStep1Valid = name.trim().length > 0 && education && year;
  // Step 2 Validation (always valid)
  const isStep2Valid = true;
  // Step 3 Validation (at least 3 interests)
  const isStep3Valid = selectedInterests.length >= 3;
  // Step 4 Validation (always valid)
  const isStep4Valid = true;

  const handleAddSkill = (skillName) => {
    if (!skillName.trim()) return;
    const exists = selectedSkills.some((s) => s.name.toLowerCase() === skillName.toLowerCase());
    if (!exists) {
      setSelectedSkills([...selectedSkills, { name: skillName.trim(), level: 'Beginner' }]);
    }
    setSkillSearch('');
  };

  const handleToggleLevel = (skillName) => {
    setSelectedSkills(
      selectedSkills.map((s) =>
        s.name === skillName
          ? { ...s, level: s.level === 'Beginner' ? 'Intermediate' : 'Beginner' }
          : s
      )
    );
  };

  const handleRemoveSkill = (skillName) => {
    setSelectedSkills(selectedSkills.filter((s) => s.name !== skillName));
  };

  const handleToggleInterest = (interest) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter((i) => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleFinish = () => {
    const chosenRole = careerGoal === 'Not sure yet' ? null : careerGoal;
    updateProfile({
      name: name.trim(),
      education,
      year,
      skills: selectedSkills,
      interests: selectedInterests,
      weeklyHours: hoursPerWeek,
      timelineWeeks,
      targetRole: chosenRole
    });

    if (!chosenRole) {
      navigate('/careers');
    } else {
      navigate('/assessment');
    }
  };

  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-6">
      <div className="w-full max-w-[560px] bg-card border border-border rounded-card p-6 sm:p-8 space-y-6">
        
        {/* Top Header: Logo + 4 Dots Progress */}
        <div className="flex items-center justify-between pb-4 border-b border-border">
          <span className="text-lg font-bold tracking-[2px] text-teal">LOCKIN</span>
          {/* 4 Dots Progress (● ○ ○ ○) */}
          <div className="flex items-center gap-1.5" aria-label={`Step ${step} of 4`}>
            {[1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={`text-sm leading-none ${
                  step === i ? 'text-teal' : step > i ? 'text-text' : 'text-border'
                }`}
              >
                ●
              </span>
            ))}
          </div>
        </div>

        {/* STEP 1: Tell us about you */}
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-text">Tell us about you</h2>
              <p className="text-xs text-muted mt-0.5">Let's set up your student foundation.</p>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <label className="text-xs text-muted block mb-1 font-medium">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="w-full h-11 px-3.5 bg-bg text-sm text-text border border-border rounded-btn focus:outline-none focus:border-teal transition-colors"
                />
              </div>

              <div>
                <label className="text-xs text-muted block mb-1 font-medium">Education Background</label>
                <select
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                  className="w-full h-11 px-3.5 bg-bg text-sm text-text border border-border rounded-btn focus:outline-none focus:border-teal transition-colors"
                >
                  <option value="B.Tech">B.Tech</option>
                  <option value="B.E">B.E</option>
                  <option value="B.Sc">B.Sc</option>
                  <option value="BCA">BCA</option>
                  <option value="MCA">MCA</option>
                  <option value="Diploma">Diploma</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-muted block mb-1 font-medium">Current Year / Status</label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="w-full h-11 px-3.5 bg-bg text-sm text-text border border-border rounded-btn focus:outline-none focus:border-teal transition-colors"
                >
                  <option value="1st Year">1st Year</option>
                  <option value="2nd Year">2nd Year</option>
                  <option value="3rd Year">3rd Year</option>
                  <option value="Final Year">Final Year</option>
                  <option value="Graduated">Graduated</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: What can you already do? */}
        {step === 2 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-text">What can you already do?</h2>
              <p className="text-xs text-muted mt-0.5">Declare existing skills to customize your starting point.</p>
            </div>

            <div className="space-y-3 pt-1">
              {/* Search or type */}
              <input
                type="text"
                value={skillSearch}
                onChange={(e) => setSkillSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill(skillSearch);
                  }
                }}
                placeholder="Search or type a skill, press Enter"
                className="w-full h-11 px-3.5 bg-bg text-sm text-text border border-border rounded-btn focus:outline-none focus:border-teal transition-colors"
              />

              {/* Suggested chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {SUGGESTED_SKILLS.map((sk) => (
                  <button
                    key={sk}
                    type="button"
                    onClick={() => handleAddSkill(sk)}
                    className="text-xs px-2.5 py-1 rounded-full bg-card border border-border hover:border-teal text-muted hover:text-text transition-colors"
                  >
                    + {sk}
                  </button>
                ))}
              </div>

              {/* Selected skills list */}
              <div className="space-y-2 pt-2 max-h-48 overflow-y-auto pr-1">
                {selectedSkills.map((sk) => (
                  <div
                    key={sk.name}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-bg border border-border text-xs"
                  >
                    <span className="font-semibold text-text">{sk.name}</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleToggleLevel(sk.name)}
                        className="px-2 py-0.5 rounded text-[10px] font-bold bg-border text-muted hover:text-teal transition-colors"
                      >
                        {sk.level}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(sk.name)}
                        className="text-muted hover:text-text p-1"
                        aria-label="Remove skill"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-xs text-muted italic">
                No skills yet? That's fine, just press Next.
              </p>
            </div>
          </div>
        )}

        {/* STEP 3: What excites you? */}
        {step === 3 && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-text">What excites you?</h2>
              <p className="text-xs text-muted mt-0.5">Pick at least 3.</p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              {INTEREST_CHIPS.map((chip) => {
                const isSelected = selectedInterests.includes(chip);
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => handleToggleInterest(chip)}
                    className={`p-3 rounded-xl border text-xs font-semibold text-left transition-colors ${
                      isSelected
                        ? 'border-teal bg-teal-soft text-teal'
                        : 'border-border bg-bg text-muted hover:text-text hover:border-border'
                    }`}
                  >
                    {chip}
                  </button>
                );
              })}
            </div>

            {selectedInterests.length < 3 && (
              <p className="text-xs text-amber-muted">
                Please select at least {3 - selectedInterests.length} more.
              </p>
            )}
          </div>
        )}

        {/* STEP 4: Your time and goal */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-xl font-bold text-text">Your time and goal</h2>
              <p className="text-xs text-muted mt-0.5">Configure your weekly pace and target direction.</p>
            </div>

            <div className="space-y-4 pt-1">
              {/* Hours per week */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-muted font-medium">Hours per week</span>
                  <span className="text-xl font-bold text-teal">{hoursPerWeek} hrs</span>
                </div>
                <input
                  type="range"
                  min="3"
                  max="30"
                  step="1"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="w-full accent-teal cursor-pointer"
                />
              </div>

              {/* Timeline segmented buttons */}
              <div>
                <span className="text-xs text-muted font-medium block mb-2">Timeline</span>
                <div className="grid grid-cols-4 gap-2">
                  {TIMELINE_OPTIONS.map((weeks) => (
                    <button
                      key={weeks}
                      type="button"
                      onClick={() => setTimelineWeeks(weeks)}
                      className={`h-10 rounded-btn text-xs font-bold transition-colors ${
                        timelineWeeks === weeks
                          ? 'bg-teal text-black'
                          : 'bg-bg border border-border text-muted hover:text-text'
                      }`}
                    >
                      {weeks} wks
                    </button>
                  ))}
                </div>
              </div>

              {/* Career Goal */}
              <div>
                <span className="text-xs text-muted font-medium block mb-2">Career goal</span>
                <select
                  value={careerGoal}
                  onChange={(e) => setCareerGoal(e.target.value)}
                  className="w-full h-11 px-3.5 bg-bg text-sm text-text border border-border rounded-btn focus:outline-none focus:border-teal transition-colors"
                >
                  {CAREER_GOALS.map((goal) => (
                    <option key={goal} value={goal}>
                      {goal}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep(step - 1)}
              className="h-[44px] px-5 rounded-btn border border-border text-xs font-semibold text-text hover:bg-border/40 transition-colors"
            >
              Back
            </button>
          ) : (
            <div></div>
          )}

          {step < 4 ? (
            <button
              type="button"
              disabled={
                (step === 1 && !isStep1Valid) ||
                (step === 2 && !isStep2Valid) ||
                (step === 3 && !isStep3Valid)
              }
              onClick={() => setStep(step + 1)}
              className="h-[44px] px-6 rounded-btn bg-teal text-black font-bold text-xs hover:bg-teal-hover disabled:opacity-40 disabled:hover:bg-teal transition-colors"
            >
              Next
            </button>
          ) : (
            <button
              type="button"
              disabled={!isStep4Valid}
              onClick={handleFinish}
              className="h-[44px] px-6 rounded-btn bg-teal text-black font-bold text-xs hover:bg-teal-hover transition-colors"
            >
              Start my journey
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
