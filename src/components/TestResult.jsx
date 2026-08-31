import { GOALS, GOAL_QUESTIONS, GOAL_SKILLS, getLevel, computeSkillScores } from "../data/goalData";

export default function TestResult({ goal, score, answers, total, selfRatings, onContinue }) {
  const level = getLevel(score);
  const goalLabel = GOALS.find((g) => g.id === goal)?.label;
  const questions = GOAL_QUESTIONS[goal];
  const skills = GOAL_SKILLS[goal];

  // ── Skill scores derived from assessment answers ──────────────────────────
  const skillScores = computeSkillScores(goal, answers); // { "Python": 100, "SQL": 50, ... }

  const colorMap = {
    rose:    { bg: "bg-rose-50",    border: "border-rose-200",    text: "text-rose-700",    badge: "bg-rose-100",    bar: "bg-rose-500",    icon: "❗" },
    amber:   { bg: "bg-amber-50",   border: "border-amber-200",   text: "text-amber-700",   badge: "bg-amber-100",   bar: "bg-amber-500",   icon: "📈" },
    emerald: { bg: "bg-emerald-50", border: "border-emerald-200", text: "text-emerald-700", badge: "bg-emerald-100", bar: "bg-emerald-500", icon: "🏆" },
  };
  const c = colorMap[level.color];
  const percent = Math.round((score / total) * 100);

  const proficiencyLabels = ["", "Novice", "Beginner", "Familiar", "Proficient", "Expert"];

  const getSkillLabel = (pct) => {
    if (pct === 100) return { text: "Mastered", color: "text-emerald-600" };
    if (pct === 50)  return { text: "Partial",  color: "text-amber-600"  };
    return                  { text: "Gap",       color: "text-rose-600"   };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-slate-100 p-6">
      <div className="max-w-2xl mx-auto space-y-6">

        {/* Score Card */}
        <div className={`${c.bg} border-2 ${c.border} rounded-3xl p-8 text-center shadow-sm`}>
          <div className="text-5xl mb-3">{c.icon}</div>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">Assessment Result — {goalLabel}</p>
          <h1 className="text-4xl font-bold text-slate-800 mb-1">{score}/{total} correct</h1>
          <p className="text-lg font-semibold mb-3">{percent}% score</p>
          <span className={`inline-block ${c.badge} ${c.text} text-base font-bold px-5 py-2 rounded-full`}>
            {level.label} Level
          </span>
          <p className="text-sm text-slate-600 mt-4 max-w-md mx-auto">{level.description}</p>
        </div>

        {/* Level gauge */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Where you land</p>
          <div className="relative h-4 bg-slate-100 rounded-full overflow-hidden mb-2">
            <div className="absolute left-0 top-0 h-4 bg-rose-200"    style={{ width: "40%" }} />
            <div className="absolute top-0 h-4 bg-amber-200"          style={{ left: "40%", width: "30%" }} />
            <div className="absolute top-0 h-4 bg-emerald-200"        style={{ left: "70%", width: "30%" }} />
            <div
              className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-2 border-white shadow-md ${c.bar}`}
              style={{ left: `calc(${(score / total) * 100}% - 10px)` }}
            />
          </div>
          <div className="flex justify-between text-xs font-medium">
            <span className="text-rose-500">Basic (0–4)</span>
            <span className="text-amber-500">Intermediate (5–7)</span>
            <span className="text-emerald-500">Skilled (8–10)</span>
          </div>
        </div>

        {/* Skill-by-skill breakdown from ASSESSMENT (not self-rating) */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 className="font-semibold text-slate-700 mb-1">Skill Breakdown — based on your test answers</h3>
          <p className="text-xs text-slate-400 mb-5">Each skill had 2 questions. Your correct answers determine each skill's score.</p>
          <div className="space-y-4">
            {skills.map((skill) => {
              const pct = skillScores[skill] ?? 0;
              const selfVal = selfRatings[skill] || 0;
              const label = getSkillLabel(pct);
              return (
                <div key={skill}>
                  <div className="flex justify-between items-center mb-1.5">
                    <span className="text-sm font-medium text-slate-700">{skill}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400">Self: {proficiencyLabels[selfVal] || "—"}</span>
                      <span className={`text-xs font-bold ${label.color}`}>{label.text} ({pct}%)</span>
                    </div>
                  </div>
                  <div className="relative w-full bg-slate-100 rounded-full h-2.5">
                    <div
                      className={`h-2.5 rounded-full ${pct === 100 ? "bg-emerald-500" : pct === 50 ? "bg-amber-400" : "bg-rose-400"}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Answer review */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
          <h3 className="font-semibold text-slate-700 mb-4">Question Review</h3>
          <div className="space-y-2">
            {questions.map((q, i) => {
              const correct = answers[q.id] === q.answer;
              return (
                <div key={q.id} className={`rounded-xl p-3 border ${correct ? "bg-emerald-50 border-emerald-200" : "bg-rose-50 border-rose-200"}`}>
                  <div className="flex items-start gap-2">
                    <span className={`text-xs font-bold shrink-0 mt-0.5 ${correct ? "text-emerald-600" : "text-rose-600"}`}>
                      {correct ? "✓" : "✗"}
                    </span>
                    <div className="flex-1">
                      <p className="text-xs text-slate-500 mb-0.5">Q{i + 1} · {q.skill}</p>
                      <p className="text-xs text-slate-700 font-medium">{q.question}</p>
                      {!correct && (
                        <p className="text-xs text-emerald-700 mt-1">Correct: {q.options[q.answer]}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => onContinue({ goal, level: level.label, score, selfRatings, skillScores })}
          className="w-full py-4 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-2xl text-sm transition-colors shadow-lg"
        >
          View My Personalized Learning Path →
        </button>
      </div>
    </div>
  );
}
