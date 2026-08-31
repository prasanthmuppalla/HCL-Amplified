import { GOALS } from "../data/goalData";

const levelColors = { Basic: "text-rose-400", Intermediate: "text-amber-400", Skilled: "text-emerald-400" };

export default function Sidebar({ active, setActive, learner }) {
  const navItems = [
    { id: "recommendations", icon: "🎯", label: "Recommendations" },
    { id: "path", icon: "🗺️", label: "Learning Path" },
    { id: "dashboard", icon: "📊", label: "Dashboard" },
    { id: "chat", icon: "💬", label: "Chat" },
    { id: "profile", icon: "👤", label: "My Profile" },
  ];

  const goalLabel = learner ? GOALS.find((g) => g.id === learner.goal)?.label : null;

  return (
    <aside className="w-64 min-h-screen bg-slate-900 text-white flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-violet-500 flex items-center justify-center text-sm font-bold">AI</div>
          <div>
            <p className="font-semibold text-sm">PathMind</p>
            <p className="text-xs text-slate-400">Learning Assistant</p>
          </div>
        </div>
        {learner && (
          <div className="mt-4 bg-slate-800 rounded-xl p-3">
            <p className="text-xs text-slate-400">Goal</p>
            <p className="text-sm font-semibold text-white">{goalLabel}</p>
            <p className={`text-xs font-semibold mt-0.5 ${levelColors[learner.level] || "text-slate-400"}`}>
              {learner.level} · {learner.score}/10 on assessment
            </p>
          </div>
        )}
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
              active === item.id
                ? "bg-violet-600 text-white"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-violet-500 flex items-center justify-center text-sm font-bold">
            {learner ? learner.goal.slice(0, 1).toUpperCase() : "U"}
          </div>
          <div>
            <p className="text-sm font-medium">{goalLabel || "Learner"}</p>
            <p className={`text-xs ${levelColors[learner?.level] || "text-slate-400"}`}>{learner?.level || ""}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
