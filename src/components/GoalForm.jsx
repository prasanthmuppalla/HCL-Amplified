import { useState } from "react";
import { GOALS, GOAL_CATEGORIES, GOAL_SKILLS } from "../data/goalData";

const colorMap = {
  sky:     { card: "border-sky-300 bg-sky-50",     badge: "bg-sky-100 text-sky-700",     active: "border-sky-500 bg-sky-50 ring-2 ring-sky-400" },
  orange:  { card: "border-orange-300 bg-orange-50", badge: "bg-orange-100 text-orange-700", active: "border-orange-500 bg-orange-50 ring-2 ring-orange-400" },
  violet:  { card: "border-violet-300 bg-violet-50", badge: "bg-violet-100 text-violet-700", active: "border-violet-500 bg-violet-50 ring-2 ring-violet-400" },
  slate:   { card: "border-slate-300 bg-slate-50",   badge: "bg-slate-200 text-slate-700",   active: "border-slate-500 bg-slate-50 ring-2 ring-slate-400" },
  emerald: { card: "border-emerald-300 bg-emerald-50", badge: "bg-emerald-100 text-emerald-700", active: "border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400" },
  purple:  { card: "border-purple-300 bg-purple-50", badge: "bg-purple-100 text-purple-700", active: "border-purple-500 bg-purple-50 ring-2 ring-purple-400" },
  green:   { card: "border-green-300 bg-green-50",   badge: "bg-green-100 text-green-700",   active: "border-green-500 bg-green-50 ring-2 ring-green-400" },
  rose:    { card: "border-rose-300 bg-rose-50",     badge: "bg-rose-100 text-rose-700",     active: "border-rose-500 bg-rose-50 ring-2 ring-rose-400" },
  red:     { card: "border-red-300 bg-red-50",       badge: "bg-red-100 text-red-700",       active: "border-red-500 bg-red-50 ring-2 ring-red-400" },
  blue:    { card: "border-blue-300 bg-blue-50",     badge: "bg-blue-100 text-blue-700",     active: "border-blue-500 bg-blue-50 ring-2 ring-blue-400" },
};

const STEPS = { GOAL: "goal", SKILLS: "skills" };

export default function GoalForm({ onSubmit }) {
  const [step, setStep] = useState(STEPS.GOAL);
  const [goal, setGoal] = useState("");
  const [ratings, setRatings] = useState({});
  const [error, setError] = useState("");

  const selectedGoal = GOALS.find((g) => g.id === goal);
  const selectedSkills = goal ? GOAL_SKILLS[goal] : [];
  const c = selectedGoal ? colorMap[selectedGoal.color] : {};

  const handleSelectGoal = (id) => {
    setGoal(id);
    setRatings({});
    setError("");
  };

  const handleGoalNext = () => {
    if (!goal) { setError("Please select a goal to continue."); return; }
    setError("");
    setStep(STEPS.SKILLS);
  };

  const handleSubmit = () => {
    const allRated = selectedSkills.every((s) => ratings[s] !== undefined);
    if (!allRated) { setError("Please rate all skills before continuing."); return; }
    setError("");
    onSubmit({ goal, selfRatings: ratings });
  };

  const proficiencyLabels = ["", "Novice", "Beginner", "Familiar", "Proficient", "Expert"];
  const proficiencyDesc  = ["", "Never used it", "Know the basics", "Can work with it", "Build things confidently", "Could teach it"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 flex flex-col items-center justify-start p-6 pt-12">
      {/* Brand header */}
      <div className="flex items-center gap-3 mb-10">
        <div className="w-10 h-10 rounded-xl bg-violet-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">P</div>
        <div>
          <p className="text-white font-bold text-xl leading-none">PathMind</p>
          <p className="text-violet-300 text-xs">AI-Powered Learning Paths</p>
        </div>
      </div>

      {/* Step indicator */}
      <div className="flex items-center gap-3 mb-8">
        {["Pick your goal", "Rate your skills", "Take the test"].map((label, i) => {
          const stepNum = i + 1;
          const current = step === STEPS.GOAL ? 1 : 2;
          const done = stepNum < current;
          const active = stepNum === current;
          return (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 ${
                done ? "bg-violet-500 border-violet-500 text-white"
                     : active ? "bg-white border-violet-400 text-violet-700"
                     : "bg-transparent border-slate-600 text-slate-500"
              }`}>
                {done ? "✓" : stepNum}
              </div>
              <span className={`text-xs font-medium ${active ? "text-white" : done ? "text-violet-400" : "text-slate-500"}`}>{label}</span>
              {i < 2 && <div className="w-8 h-px bg-slate-600 mx-1" />}
            </div>
          );
        })}
      </div>

      {/* ── STEP 1: GOAL SELECTION ── */}
      {step === STEPS.GOAL && (
        <div className="w-full max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">Where do you want to go?</h1>
            <p className="text-slate-400 text-sm">Pick a career path or specialization track. We'll assess your skills and build your personalized roadmap.</p>
          </div>

          {GOAL_CATEGORIES.map((cat) => (
            <div key={cat.label} className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">{cat.icon}</span>
                <h2 className="text-white font-semibold">{cat.label}</h2>
                <span className="text-xs text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">{cat.description}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {cat.goals.map((gid) => {
                  const g = GOALS.find((x) => x.id === gid);
                  if (!g) return null;
                  const gc = colorMap[g.color];
                  const skills = GOAL_SKILLS[g.id];
                  const isSelected = goal === g.id;
                  return (
                    <button
                      key={g.id}
                      onClick={() => handleSelectGoal(g.id)}
                      className={`relative text-left p-5 rounded-2xl border-2 transition-all duration-200 group ${
                        isSelected ? gc.active : "border-slate-700 bg-slate-800 hover:border-slate-500"
                      }`}
                    >
                      {isSelected && (
                        <div className="absolute top-3 right-3 w-5 h-5 bg-violet-500 rounded-full flex items-center justify-center text-white text-xs font-bold">✓</div>
                      )}
                      <span className="text-2xl block mb-2">{g.icon}</span>
                      <p className={`font-bold text-sm mb-1 ${isSelected ? "text-slate-800" : "text-white"}`}>{g.label}</p>
                      <p className={`text-xs leading-snug mb-3 ${isSelected ? "text-slate-600" : "text-slate-400"}`}>{g.desc}</p>
                      <div className="flex flex-wrap gap-1">
                        {skills.slice(0, 3).map((s) => (
                          <span key={s} className={`text-xs px-2 py-0.5 rounded-full font-medium ${isSelected ? gc.badge : "bg-slate-700 text-slate-300"}`}>
                            {s.split(" ")[0]}
                          </span>
                        ))}
                        {skills.length > 3 && (
                          <span className={`text-xs px-2 py-0.5 rounded-full ${isSelected ? gc.badge : "bg-slate-700 text-slate-400"}`}>+{skills.length - 3}</span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          {error && <p className="text-rose-400 text-sm mb-4 text-center">{error}</p>}

          <button
            onClick={handleGoalNext}
            disabled={!goal}
            className="w-full py-4 bg-violet-600 hover:bg-violet-500 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold rounded-2xl transition-colors text-sm"
          >
            {goal ? `Continue with ${selectedGoal?.label} →` : "Select a path to continue"}
          </button>
        </div>
      )}

      {/* ── STEP 2: SKILL SELF-RATING ── */}
      {step === STEPS.SKILLS && selectedGoal && (
        <div className="w-full max-w-2xl">
          <div className="text-center mb-8">
            <span className="text-4xl block mb-3">{selectedGoal.icon}</span>
            <h1 className="text-2xl font-bold text-white mb-2">How would you rate yourself?</h1>
            <p className="text-slate-400 text-sm">Before the test, tell us where you think you stand on each core skill for <span className="text-violet-300 font-semibold">{selectedGoal.label}</span>.</p>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 space-y-7">
            {selectedSkills.map((skill) => {
              const val = ratings[skill];
              return (
                <div key={skill}>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-sm font-semibold text-slate-800">{skill}</span>
                    {val ? (
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${c.badge}`}>
                        {proficiencyLabels[val]} — {proficiencyDesc[val]}
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">Not rated yet</span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((v) => (
                      <button
                        key={v}
                        onClick={() => setRatings((prev) => ({ ...prev, [skill]: v }))}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-bold border-2 transition-all ${
                          val === v
                            ? `bg-violet-600 border-violet-600 text-white`
                            : "border-slate-200 text-slate-500 hover:border-violet-300 hover:text-violet-600"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-slate-300 mt-1 px-1">
                    <span>Novice</span><span>Expert</span>
                  </div>
                </div>
              );
            })}

            {error && <p className="text-rose-500 text-sm font-medium">{error}</p>}

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => { setStep(STEPS.GOAL); setError(""); }}
                className="px-5 py-3 rounded-xl border border-slate-200 text-slate-500 text-sm font-medium hover:bg-slate-50 transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={handleSubmit}
                className="flex-1 py-3 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl transition-colors text-sm"
              >
                Continue to Skill Assessment →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
