import { useState } from "react";
import { GOALS, GOAL_SKILLS } from "../data/goalData";

export default function ProfileView({ learner }) {
  const [showToast, setShowToast] = useState(false);

  const goal = learner?.goal;
  const level = learner?.level;
  const goalLabel = GOALS.find((g) => g.id === goal)?.label || "—";
  const skills = goal ? GOAL_SKILLS[goal] : [];

  const proficiencyLabels = ["", "Novice", "Beginner", "Familiar", "Proficient", "Expert"];
  const levelBadge = { Basic: "bg-rose-100 text-rose-700", Intermediate: "bg-amber-100 text-amber-700", Skilled: "bg-emerald-100 text-emerald-700" };

  const save = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto">
      {showToast && (
        <div className="fixed top-6 right-6 bg-emerald-500 text-white px-5 py-3 rounded-xl shadow-lg text-sm font-medium z-50 flex items-center gap-2">
          ✓ Profile saved successfully
        </div>
      )}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">My Profile</h1>
        <p className="text-slate-500 text-sm mt-1">Your goal and assessed skill profile.</p>
      </div>

      {/* Profile summary card */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-violet-500 flex items-center justify-center text-2xl font-bold text-white">
            {goalLabel.charAt(0)}
          </div>
          <div className="flex-1">
            <p className="text-lg font-bold text-slate-800">{goalLabel}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${levelBadge[level] || "bg-slate-100 text-slate-600"}`}>
                {level || "—"} Level
              </span>
              <span className="text-xs text-slate-400">Assessment score: {learner?.score ?? "—"}/10</span>
            </div>
          </div>
        </div>
      </div>

      {/* Skill scores from assessment */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
        <h3 className="font-semibold text-slate-700 mb-1">Skill Profile — from Assessment</h3>
        <p className="text-xs text-slate-400 mb-4">Based on your test answers. Each skill had 2 questions.</p>
        <div className="space-y-4">
          {skills.map((skill) => {
            const pct = learner?.skillScores?.[skill] ?? 0;
            const selfVal = learner?.selfRatings?.[skill] || 0;
            const barColor = pct === 100 ? "bg-emerald-500" : pct === 50 ? "bg-amber-400" : "bg-rose-400";
            const labelColor = pct === 100 ? "text-emerald-600" : pct === 50 ? "text-amber-600" : "text-rose-500";
            const labelText = pct === 100 ? "Mastered" : pct === 50 ? "Partial" : "Needs Work";
            return (
              <div key={skill}>
                <div className="flex justify-between items-center text-sm mb-1.5">
                  <span className="text-slate-700 font-medium">{skill}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-slate-400">Self: {proficiencyLabels[selfVal] || "—"}</span>
                    <span className={`text-xs font-bold ${labelColor}`}>{labelText} ({pct}%)</span>
                  </div>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                  <div className={`${barColor} h-2 rounded-full transition-all`} style={{ width: `${Math.max(pct, 4)}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Required skills for goal */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-6">
        <h3 className="font-semibold text-slate-700 mb-3">Required Skills for {goalLabel}</h3>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="bg-violet-50 text-violet-700 text-xs font-medium px-3 py-1.5 rounded-full border border-violet-200">
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={save} className="bg-violet-600 hover:bg-violet-700 text-white px-6 py-3 rounded-xl font-medium text-sm transition-colors">
          Save Profile
        </button>
      </div>
    </div>
  );
}
