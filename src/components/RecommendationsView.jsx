import { useState } from "react";
import { GOAL_COURSES, GOALS } from "../data/goalData";
import ExplainModal from "./ExplainModal";

const diffColor = {
  Beginner: { bg: "bg-emerald-50", text: "text-emerald-700", border: "border-emerald-200" },
  Intermediate: { bg: "bg-amber-50", text: "text-amber-700", border: "border-amber-200" },
  Advanced: { bg: "bg-rose-50", text: "text-rose-700", border: "border-rose-200" },
};

export default function RecommendationsView({ learner }) {
  const [modal, setModal] = useState(null);
  const [activeFilter, setActiveFilter] = useState("relevance");

  const goal = learner?.goal;
  const level = learner?.level;
  const goalLabel = GOALS.find((g) => g.id === goal)?.label;

  const courses = goal && level ? GOAL_COURSES[goal]?.[level] || [] : [];

  const sorted = [...courses].sort((a, b) => {
    if (activeFilter === "relevance") return b.match - a.match;
    if (activeFilter === "difficulty") {
      const order = { Beginner: 0, Intermediate: 1, Advanced: 2 };
      return (order[a.difficulty] ?? 1) - (order[b.difficulty] ?? 1);
    }
    if (activeFilter === "duration") return a.duration.localeCompare(b.duration);
    return 0;
  });

  const levelBadgeColor = { Basic: "bg-rose-100 text-rose-700", Intermediate: "bg-amber-100 text-amber-700", Skilled: "bg-emerald-100 text-emerald-700" };

  return (
    <div className="max-w-5xl mx-auto">
      {modal && <ExplainModal course={modal} onClose={() => setModal(null)} />}

      <div className="mb-6 flex items-start justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Recommendations</h1>
          <div className="flex items-center gap-2 mt-1">
            <p className="text-slate-500 text-sm">Curated for</p>
            {goalLabel && <span className="text-xs font-semibold bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full">{goalLabel}</span>}
            {level && <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${levelBadgeColor[level] || ""}`}>{level}</span>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 mr-1">Sort by:</span>
          {["relevance", "difficulty", "duration"].map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                activeFilter === f ? "bg-violet-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:border-violet-300"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {sorted.map((course) => {
          const dc = diffColor[course.difficulty] || diffColor.Intermediate;
          return (
            <div key={course.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 flex flex-col hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <span className={`${dc.bg} ${dc.text} text-xs font-medium px-2.5 py-1 rounded-full border ${dc.border}`}>
                  {course.difficulty}
                </span>
                <span className="bg-violet-50 text-violet-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                  {course.match}% match
                </span>
              </div>
              <h3 className="font-semibold text-slate-800 text-sm mb-1 leading-snug">{course.title}</h3>
              <p className="text-xs text-slate-400 mb-3">{course.provider} · {course.duration}</p>
              <div className="flex flex-wrap gap-1 mb-4">
                {course.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{tag}</span>
                ))}
              </div>
              <div className="mt-auto flex items-center justify-between">
                <span className="text-xs text-slate-400">⭐ {course.rating} · {course.students} students</span>
                <button
                  onClick={() => setModal(course)}
                  className="text-xs font-medium text-violet-600 hover:text-violet-700 bg-violet-50 px-3 py-1.5 rounded-lg hover:bg-violet-100 transition-colors"
                >
                  Why this?
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
