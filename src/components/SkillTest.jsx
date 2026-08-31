import { useState } from "react";
import { GOAL_QUESTIONS, GOALS } from "../data/goalData";

export default function SkillTest({ goal, selfRatings, onComplete }) {
  const questions = GOAL_QUESTIONS[goal];
  const goalLabel = GOALS.find((g) => g.id === goal)?.label;
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const answered = Object.keys(answers).length;
  const total = questions.length;
  const allAnswered = answered === total;

  const pick = (qId, optIdx) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    setError("");
  };

  const submit = () => {
    if (!allAnswered) {
      setError(`Please answer all ${total} questions before submitting.`);
      return;
    }
    const score = questions.reduce((acc, q) => acc + (answers[q.id] === q.answer ? 1 : 0), 0);
    onComplete({ score, answers, total });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-slate-100 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide mb-1">Skill Assessment</p>
              <h1 className="text-xl font-bold text-slate-800">{goalLabel}</h1>
              <p className="text-sm text-slate-500 mt-0.5">Answer all {total} questions — this determines your personalized learning path.</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-violet-600">{answered}/{total}</p>
              <p className="text-xs text-slate-400">answered</p>
            </div>
          </div>
          {/* Progress bar */}
          <div className="mt-4 bg-slate-100 rounded-full h-2">
            <div
              className="bg-violet-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(answered / total) * 100}%` }}
            />
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-5">
          {questions.map((q, idx) => (
            <div key={q.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
              <p className="text-xs font-semibold text-violet-500 mb-2">Question {idx + 1} of {total}</p>
              <p className="text-sm font-semibold text-slate-800 mb-4 leading-relaxed">{q.question}</p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => {
                  const selected = answers[q.id] === oi;
                  return (
                    <button
                      key={oi}
                      onClick={() => pick(q.id, oi)}
                      className={`w-full text-left px-4 py-3 rounded-xl border-2 text-sm transition-all ${
                        selected
                          ? "border-violet-500 bg-violet-50 text-violet-700 font-medium"
                          : "border-slate-200 text-slate-600 hover:border-violet-300 hover:bg-violet-50"
                      }`}
                    >
                      <span className="font-semibold mr-2 text-slate-400">{String.fromCharCode(65 + oi)}.</span>
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Submit */}
        <div className="mt-6 bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          {error && <p className="text-rose-500 text-sm mb-3 font-medium">{error}</p>}
          {!allAnswered && (
            <p className="text-xs text-slate-400 mb-3 text-center">
              {total - answered} question{total - answered !== 1 ? "s" : ""} remaining
            </p>
          )}
          <button
            onClick={submit}
            className={`w-full py-4 rounded-2xl font-semibold text-sm transition-colors ${
              allAnswered
                ? "bg-violet-600 hover:bg-violet-700 text-white"
                : "bg-slate-100 text-slate-400 cursor-not-allowed"
            }`}
          >
            {allAnswered ? "Submit & See My Results →" : `Answer all ${total} questions to submit`}
          </button>
        </div>
      </div>
    </div>
  );
}
