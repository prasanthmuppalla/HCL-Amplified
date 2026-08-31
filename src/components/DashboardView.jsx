import { useState, useEffect, useRef, useCallback } from "react";
import { GOALS, GOAL_SKILLS } from "../data/goalData";

// ─── HEATMAP DATA ────────────────────────────────────────────────────────────
// Active days count from the learner's FIRST login (today = Day 1).
// All days before today are level 0 (empty). Today is marked level 3 on mount.
// In production this would be stored in a DB keyed by userId + date.
// Here we use React state — each "Log Today" simulates a new daily login.

const LOGIN_DATE = (() => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
})();

function buildEmptyYear() {
  const data = [];
  const today = new Date(LOGIN_DATE);
  for (let i = 364; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    // Days before login day are completely empty
    // Day 0 (today) gets level 3 — first login always counts as active
    data.push({ date: d, level: i === 0 ? 3 : 0 });
  }
  return data;
}

const HEATMAP_COLORS = [
  "bg-slate-800",           // 0 - no activity
  "bg-emerald-900",         // 1 - low
  "bg-emerald-700",         // 2 - medium
  "bg-emerald-500",         // 3 - high
  "bg-emerald-400",         // 4 - very high
];

// Skill radar mock data per goal
const SKILL_RADAR_DATA = {
  "fullstack-dev":   [{ skill: "HTML/CSS", base: 70, current: 85 }, { skill: "JavaScript", base: 50, current: 72 }, { skill: "React", base: 35, current: 65 }, { skill: "Node.js", base: 20, current: 48 }, { skill: "Databases", base: 30, current: 55 }, { skill: "DevOps", base: 10, current: 30 }],
  "frontend-dev":    [{ skill: "HTML/CSS", base: 65, current: 88 }, { skill: "JavaScript", base: 55, current: 78 }, { skill: "React", base: 40, current: 70 }, { skill: "TypeScript", base: 20, current: 50 }, { skill: "Testing", base: 10, current: 35 }, { skill: "Performance", base: 15, current: 42 }],
  "backend-dev":     [{ skill: "Node.js", base: 45, current: 75 }, { skill: "Databases", base: 40, current: 70 }, { skill: "REST APIs", base: 35, current: 68 }, { skill: "Auth", base: 20, current: 52 }, { skill: "System Design", base: 15, current: 40 }, { skill: "Docker", base: 10, current: 35 }],
  "devops-engineer": [{ skill: "Linux", base: 50, current: 78 }, { skill: "Docker", base: 30, current: 65 }, { skill: "CI/CD", base: 20, current: 58 }, { skill: "Cloud", base: 25, current: 60 }, { skill: "K8s", base: 10, current: 40 }, { skill: "IaC", base: 15, current: 45 }],
  "data-scientist":  [{ skill: "Python", base: 60, current: 82 }, { skill: "Statistics", base: 45, current: 70 }, { skill: "ML", base: 30, current: 60 }, { skill: "SQL", base: 50, current: 72 }, { skill: "DataViz", base: 40, current: 65 }, { skill: "Deep Learning", base: 15, current: 38 }],
  "ai-ml-engineer":  [{ skill: "Python", base: 55, current: 78 }, { skill: "Deep Learning", base: 35, current: 65 }, { skill: "NLP", base: 25, current: 55 }, { skill: "MLOps", base: 15, current: 42 }, { skill: "Math", base: 50, current: 68 }, { skill: "LLMs", base: 10, current: 45 }],
};

const DEFAULT_RADAR = [
  { skill: "Fundamentals", base: 40, current: 65 },
  { skill: "Core Skills",  base: 30, current: 55 },
  { skill: "Advanced",     base: 15, current: 38 },
  { skill: "Projects",     base: 20, current: 45 },
  { skill: "Tools",        base: 35, current: 58 },
  { skill: "Best Practices", base: 25, current: 50 },
];

// Milestones per goal
const MILESTONES = {
  "fullstack-dev":   [{ id: 1, title: "Frontend Foundations", pct: 100, status: "completed", nodes: ["HTML & CSS", "JavaScript", "Git"] }, { id: 2, title: "Core Frameworks", pct: 65, status: "in-progress", nodes: ["React", "Node.js", "PostgreSQL", "TypeScript"] }, { id: 3, title: "Full-Stack Integration", pct: 10, status: "in-progress", nodes: ["Full-Stack App", "Next.js", "Testing", "DevOps"] }, { id: 4, title: "Capstone", pct: 0, status: "locked", nodes: ["SaaS Product", "Portfolio & Job Prep"] }],
  "frontend-dev":    [{ id: 1, title: "HTML/CSS Mastery", pct: 100, status: "completed", nodes: ["HTML5 & CSS3", "Git & GitHub"] }, { id: 2, title: "JavaScript & React", pct: 70, status: "in-progress", nodes: ["JavaScript Core", "React Fundamentals", "TypeScript"] }, { id: 3, title: "Advanced Frontend", pct: 0, status: "locked", nodes: ["Next.js", "Testing", "Performance"] }, { id: 4, title: "Portfolio", pct: 0, status: "locked", nodes: ["Design System", "Portfolio"] }],
  "backend-dev":     [{ id: 1, title: "Programming Basics", pct: 100, status: "completed", nodes: ["JS/Python Basics", "SQL & DBs"] }, { id: 2, title: "API Development", pct: 55, status: "in-progress", nodes: ["REST APIs", "Auth & Security"] }, { id: 3, title: "Scale & Architecture", pct: 0, status: "locked", nodes: ["System Design", "Microservices"] }, { id: 4, title: "Production", pct: 0, status: "locked", nodes: ["Production API Capstone"] }],
  "devops-engineer": [{ id: 1, title: "Linux & Networking", pct: 100, status: "completed", nodes: ["Linux", "Networking"] }, { id: 2, title: "Containers & Cloud", pct: 60, status: "in-progress", nodes: ["Docker", "CI/CD", "AWS"] }, { id: 3, title: "Orchestration", pct: 0, status: "locked", nodes: ["Kubernetes", "Terraform"] }, { id: 4, title: "Production Infra", pct: 0, status: "locked", nodes: ["Production Infrastructure"] }],
  "data-scientist":  [{ id: 1, title: "Data Foundations", pct: 100, status: "completed", nodes: ["Python", "Statistics"] }, { id: 2, title: "ML Core", pct: 50, status: "in-progress", nodes: ["Machine Learning", "SQL"] }, { id: 3, title: "Deep Learning", pct: 0, status: "locked", nodes: ["Deep Learning", "MLOps"] }, { id: 4, title: "AI Capstone", pct: 0, status: "locked", nodes: ["AI Project"] }],
};

const DEFAULT_MILESTONES = [
  { id: 1, title: "Foundations", pct: 100, status: "completed", nodes: ["Core Fundamentals", "Tools"] },
  { id: 2, title: "Core Skills", pct: 45, status: "in-progress", nodes: ["Primary Skill", "Secondary Skill"] },
  { id: 3, title: "Advanced", pct: 0, status: "locked", nodes: ["Advanced Topics"] },
  { id: 4, title: "Capstone", pct: 0, status: "locked", nodes: ["Final Project"] },
];

const NEXT_ACTIONS = {
  "fullstack-dev":   { title: "React — UI Framework", subtitle: "Core stage · Lesson 4: useContext & Global State", time: "~45 min", stage: "Core" },
  "frontend-dev":    { title: "React Fundamentals", subtitle: "Core stage · Lesson 3: Hooks deep dive", time: "~60 min", stage: "Core" },
  "backend-dev":     { title: "REST API Design", subtitle: "Core stage · Lesson 2: Route handlers & middleware", time: "~50 min", stage: "Core" },
  "devops-engineer": { title: "Docker & Containers", subtitle: "Core stage · Lesson 2: Docker Compose", time: "~40 min", stage: "Core" },
  "data-scientist":  { title: "Machine Learning", subtitle: "Core stage · Lesson 2: Linear Regression", time: "~55 min", stage: "Core" },
  "ai-ml-engineer":  { title: "Deep Learning with PyTorch", subtitle: "Core stage · Lesson 3: Training loops", time: "~70 min", stage: "Core" },
};

const DEFAULT_NEXT = { title: "Continue Your Path", subtitle: "Pick up where you left off", time: "~45 min", stage: "Core" };

const DEADLINES = {
  "fullstack-dev":   [{ id: 1, task: "Finish 'React Hooks' module", due: "Friday", urgency: "medium" }, { id: 2, task: "Submit first Node.js project", due: "Next Monday", urgency: "low" }, { id: 3, task: "Complete PostgreSQL exercises", due: "This week", urgency: "high" }],
  "data-scientist":  [{ id: 1, task: "Complete Pandas EDA exercise", due: "Friday", urgency: "high" }, { id: 2, task: "Watch ML lecture series (3 videos)", due: "This weekend", urgency: "medium" }, { id: 3, task: "Submit SQL challenge", due: "Next Wednesday", urgency: "low" }],
  "devops-engineer": [{ id: 1, task: "Set up Docker dev environment", due: "Today", urgency: "high" }, { id: 2, task: "Complete CI/CD GitHub Actions lab", due: "Friday", urgency: "medium" }, { id: 3, task: "Read AWS networking fundamentals", due: "Next week", urgency: "low" }],
};

const DEFAULT_DEADLINES = [
  { id: 1, task: "Complete current module", due: "This Friday", urgency: "high" },
  { id: 2, task: "Practice exercises (set 2)", due: "Next Monday", urgency: "medium" },
  { id: 3, task: "Review week\'s concepts", due: "This weekend", urgency: "low" },
];

const AI_INSIGHTS = {
  "fullstack-dev":   "You\'re progressing 23% faster through Backend topics than Frontend. Before advancing to Full-Stack Integration, consider spending 2 more sessions on React state management — it\'ll make the integration phase significantly smoother.",
  "frontend-dev":    "Your CSS scores are excellent but JavaScript async patterns show a gap. Spending 3 focused sessions on Promises and async/await now will unlock React\'s useEffect patterns much faster.",
  "backend-dev":     "Your SQL fundamentals are strong (top 15% of learners on this path). Consider pairing the REST API module with a real mini-project — learners who build alongside the course complete 40% faster.",
  "devops-engineer": "Your Linux score from the quiz puts you ahead of 71% of DevOps learners at your stage. Leverage this — the Docker module will feel intuitive given your Linux foundation.",
  "data-scientist":  "Statistics is your strongest subject from the quiz. Lean into it — the ML Specialization will make much more sense if you tackle the math-heavy sections first rather than skipping to code.",
  "ai-ml-engineer":  "You\'re spending more time on NLP than PyTorch fundamentals. Strong NLP skills require a solid PyTorch base — consider alternating sessions to build both in parallel.",
};

const DEFAULT_AI_INSIGHT = "Based on your assessment results, your strongest skill area is your foundation. Focus on hands-on projects alongside theory — learners who build while learning complete their paths 35% faster.";

const PEER_DATA = {
  Basic:        { pct: 72, message: "You\'re ahead of 72% of learners at Basic level on this path.", sub: "Keep up this pace and you\'ll reach Intermediate in ~3 weeks." },
  Intermediate: { pct: 54, message: "You\'re ahead of 54% of Intermediate learners on this path.", sub: "You\'re right in the productive middle — push for the top 30%." },
  Skilled:      { pct: 31, message: "You\'re in the top 31% of Skilled learners on this path.", sub: "Advanced learners are rare. You\'re well positioned for senior roles." },
};

const RECO_SNAPSHOT = {
  "fullstack-dev":   [{ title: "Full-Stack Open 2024", provider: "University of Helsinki", diff: "Intermediate", color: "amber" }, { title: "Next.js 14 — Complete Guide", provider: "Udemy", diff: "Intermediate", color: "amber" }, { title: "PostgreSQL — Complete Guide", provider: "Udemy", diff: "Intermediate", color: "amber" }],
  "frontend-dev":    [{ title: "The Complete JS Course", provider: "Udemy", diff: "Intermediate", color: "amber" }, { title: "Advanced React Patterns", provider: "Frontend Masters", diff: "Advanced", color: "rose" }, { title: "Web Performance", provider: "Frontend Masters", diff: "Intermediate", color: "amber" }],
  "data-scientist":  [{ title: "ML Specialization", provider: "DeepLearning.AI", diff: "Intermediate", color: "amber" }, { title: "Statistics for DS (MIT)", provider: "edX", diff: "Intermediate", color: "amber" }, { title: "Kaggle 30 Days of ML", provider: "Kaggle", diff: "Beginner", color: "emerald" }],
};

const DEFAULT_RECO = [
  { title: "Core Skills Deep Dive", provider: "Coursera", diff: "Intermediate", color: "amber" },
  { title: "Hands-On Project Course", provider: "Udemy", diff: "Beginner", color: "emerald" },
  { title: "Advanced Specialization", provider: "edX", diff: "Advanced", color: "rose" },
];

// Tutorial steps config — matches section IDs
const TUTORIAL_STEPS = [
  { id: "section-header",      title: "Welcome to Your Dashboard! 👋",         desc: "This is your command center. See your overall progress, streak, and goal at a glance." },
  { id: "section-heatmap",     title: "🔥 Activity Heatmap",                   desc: "Like GitHub\'s contribution graph — every square is a day. Green = active learning day. Build those streaks!" },
  { id: "section-radar",       title: "📡 Skill Radar Chart",                   desc: "See how your skills have grown since your initial quiz. The outer ring is your current level, inner is your baseline." },
  { id: "section-milestones",  title: "🗺️ Milestone Tracker",                   desc: "Your path is broken into milestones. Click any milestone to see the courses inside it." },
  { id: "section-nextaction",  title: "⚡ Next Recommended Action",              desc: "This is what you should do RIGHT NOW. We pick the highest-priority unlocked task from your path." },
  { id: "section-reco",        title: "🎯 Recommendations Snapshot",            desc: "A quick preview of courses tailored to your goal and level. Hit \'View All\' for the full list." },
  { id: "section-weekly",      title: "⏱ Weekly Goal Tracker",                  desc: "Set a learning goal (hours/week) and track your actual time. Consistency beats intensity." },
  { id: "section-insight",     title: "🤖 AI Insight",                           desc: "Your personal AI tutor\'s observation about your learning patterns. Powered by your assessment + activity data." },
  { id: "section-peer",        title: "👥 Peer Comparison",                      desc: "See how you stack up against learners on the same path and level. Friendly motivation, not pressure." },
  { id: "section-deadlines",   title: "📅 Upcoming Deadlines",                   desc: "Self-set checkpoints to keep you on pace. Complete these to stay on the recommended schedule." },
];

// ─── RADAR CHART (SVG) ────────────────────────────────────────────────────────
function RadarChart({ data }) {
  const size = 220;
  const cx = size / 2;
  const cy = size / 2;
  const r = 85;
  const n = data.length;

  const angle = (i) => (Math.PI * 2 * i) / n - Math.PI / 2;
  const pt = (val, i) => {
    const pct = val / 100;
    return { x: cx + r * pct * Math.cos(angle(i)), y: cy + r * pct * Math.sin(angle(i)) };
  };

  const polygon = (vals) => vals.map((v, i) => { const p = pt(v, i); return `${p.x},${p.y}`; }).join(" ");

  const gridLevels = [20, 40, 60, 80, 100];

  return (
    <svg width={size} height={size} className="mx-auto">
      {/* Grid rings */}
      {gridLevels.map((lvl) => (
        <polygon key={lvl} points={data.map((_, i) => { const p = pt(lvl, i); return `${p.x},${p.y}`; }).join(" ")}
          fill="none" stroke="#334155" strokeWidth="1" />
      ))}
      {/* Axis lines */}
      {data.map((_, i) => {
        const p = pt(100, i);
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#334155" strokeWidth="1" />;
      })}
      {/* Baseline area */}
      <polygon points={polygon(data.map((d) => d.base))} fill="rgba(99,102,241,0.15)" stroke="#6366f1" strokeWidth="1.5" />
      {/* Current area */}
      <polygon points={polygon(data.map((d) => d.current))} fill="rgba(52,211,153,0.2)" stroke="#34d399" strokeWidth="2" />
      {/* Skill labels */}
      {data.map((d, i) => {
        const p = pt(118, i);
        return <text key={i} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" fontSize="9" fill="#94a3b8">{d.skill}</text>;
      })}
    </svg>
  );
}

// ─── HEATMAP ──────────────────────────────────────────────────────────────────
function Heatmap({ data, loginDate }) {
  const [tooltip, setTooltip] = useState(null);

  // Group into weeks (columns), each column = 7 days
  const weeks = [];
  let week = [];
  // Pad to start on Sunday
  const firstDay = data[0].date.getDay();
  for (let p = 0; p < firstDay; p++) week.push(null);
  data.forEach((d) => {
    week.push(d);
    if (week.length === 7) { weeks.push(week); week = []; }
  });
  if (week.length > 0) {
    while (week.length < 7) week.push(null);
    weeks.push(week);
  }

  const totalActive = data.filter((d) => d.level > 0).length;
  // Consecutive streak from today backwards
  const streak = (() => {
    let s = 0;
    for (let i = data.length - 1; i >= 0; i--) {
      if (data[i].level > 0) s++;
      else break;
    }
    return s;
  })();

  const loginStr = loginDate
    ? loginDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "";

  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const dayLabels = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

  // Month labels — find first week of each month
  const monthLabels = [];
  weeks.forEach((w, wi) => {
    const first = w.find((d) => d !== null);
    if (first && first.date.getDate() <= 7) {
      const prev = monthLabels[monthLabels.length - 1];
      if (!prev || prev.month !== first.date.getMonth()) {
        monthLabels.push({ wi, month: first.date.getMonth(), label: months[first.date.getMonth()] });
      }
    }
  });

  const formatDate = (d) => d.date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <div className="relative overflow-x-auto">
      {/* Stats row */}
      <div className="flex items-center gap-4 mb-4 flex-wrap text-xs text-slate-400">
        <span>
          <span className="text-emerald-400 font-bold">{totalActive}</span> active day{totalActive !== 1 ? "s" : ""} since Day 1
        </span>
        <span>·</span>
        <span>Current streak: <span className="text-emerald-400 font-bold">{streak} day{streak !== 1 ? "s" : ""} 🔥</span></span>
        {loginStr && (
          <>
            <span>·</span>
            <span className="text-slate-500">Started: {loginStr}</span>
          </>
        )}
      </div>

      {/* Month labels */}
      <div className="flex ml-8 mb-1 gap-0">
        {weeks.map((_, wi) => {
          const lbl = monthLabels.find((m) => m.wi === wi);
          return <div key={wi} className="w-3.5 shrink-0 text-xs text-slate-500 text-left" style={{ fontSize: "9px" }}>{lbl ? lbl.label : ""}</div>;
        })}
      </div>

      <div className="flex gap-0.5">
        {/* Day labels */}
        <div className="flex flex-col gap-0.5 mr-1">
          {dayLabels.map((d, i) => (
            <div key={d} className="h-3 flex items-center text-slate-600" style={{ fontSize: "8px", width: "22px" }}>
              {i % 2 === 1 ? d : ""}
            </div>
          ))}
        </div>
        {/* Grid */}
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-0.5">
            {week.map((day, di) => {
              if (!day) return <div key={di} className="w-3 h-3 rounded-sm" />;
              return (
                <div
                  key={di}
                  className={`w-3 h-3 rounded-sm cursor-pointer transition-transform hover:scale-125 ${HEATMAP_COLORS[day.level]}`}
                  onMouseEnter={(e) => setTooltip({ day, x: e.clientX, y: e.clientY })}
                  onMouseLeave={() => setTooltip(null)}
                />
              );
            })}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-1 mt-3 text-xs text-slate-500">
        <span>Less</span>
        {[0,1,2,3,4].map((l) => <div key={l} className={`w-3 h-3 rounded-sm ${HEATMAP_COLORS[l]}`} />)}
        <span>More</span>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div className="fixed z-50 bg-slate-900 border border-slate-700 text-white text-xs px-3 py-2 rounded-xl shadow-xl pointer-events-none"
          style={{ left: tooltip.x + 12, top: tooltip.y - 36 }}>
          {tooltip.day.level === 0
            ? `No activity on ${formatDate(tooltip.day)}`
            : `${tooltip.day.level} activit${tooltip.day.level > 1 ? "ies" : "y"} on ${formatDate(tooltip.day)}`}
        </div>
      )}
    </div>
  );
}

// ─── TUTORIAL OVERLAY ─────────────────────────────────────────────────────────
function TutorialOverlay({ step, totalSteps, onNext, onBack, onSkip, onFinish, dontShow, setDontShow }) {
  const [rect, setRect] = useState(null);

  useEffect(() => {
    const el = document.getElementById(TUTORIAL_STEPS[step].id);
    if (!el) return;
    const r = el.getBoundingClientRect();
    setRect(r);
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [step]);

  if (!rect) return null;

  const isLast = step === totalSteps - 1;
  const padding = 8;

  return (
    <>
      {/* Dark overlay with hole */}
      <div className="fixed inset-0 z-40 pointer-events-none">
        <svg width="100%" height="100%" className="absolute inset-0">
          <defs>
            <mask id="spotlight-mask">
              <rect width="100%" height="100%" fill="white" />
              <rect
                x={rect.left - padding} y={rect.top - padding}
                width={rect.width + padding * 2} height={rect.height + padding * 2}
                rx="12" fill="black"
              />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="rgba(0,0,0,0.75)" mask="url(#spotlight-mask)" />
        </svg>
        {/* Spotlight border glow */}
        <div className="absolute border-2 border-emerald-400 rounded-xl shadow-[0_0_0_4px_rgba(52,211,153,0.2)] transition-all duration-300"
          style={{ left: rect.left - padding, top: rect.top - padding, width: rect.width + padding * 2, height: rect.height + padding * 2 }} />
      </div>

      {/* Tooltip card */}
      <div
        className="fixed z-50 w-80 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-5 transition-all duration-200"
        style={{
          left: Math.min(rect.left, window.innerWidth - 340),
          top: rect.bottom + padding + 16 > window.innerHeight - 180
            ? rect.top - 220 - padding
            : rect.bottom + padding + 8,
        }}
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-400 font-semibold">Step {step + 1} of {totalSteps}</span>
          <button onClick={onSkip} className="text-xs text-slate-500 hover:text-slate-300 transition-colors">Skip tour</button>
        </div>
        <h4 className="text-white font-bold text-sm mb-1">{TUTORIAL_STEPS[step].title}</h4>
        <p className="text-slate-400 text-xs leading-relaxed mb-4">{TUTORIAL_STEPS[step].desc}</p>

        <label className="flex items-center gap-2 text-xs text-slate-500 mb-4 cursor-pointer">
          <input type="checkbox" checked={dontShow} onChange={(e) => setDontShow(e.target.checked)} className="accent-emerald-500" />
          Don\'t show this again
        </label>

        <div className="flex gap-2">
          <button
            onClick={onBack}
            disabled={step === 0}
            className="px-3 py-2 text-xs font-medium rounded-xl border border-slate-700 text-slate-400 disabled:opacity-30 hover:bg-slate-800 transition-colors"
          >← Back</button>
          {isLast ? (
            <button onClick={onFinish} className="flex-1 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-colors">
              Finish ✓
            </button>
          ) : (
            <button onClick={onNext} className="flex-1 py-2 text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-colors">
              Next →
            </button>
          )}
        </div>
      </div>
    </>
  );
}

// ─── MAIN DASHBOARD ───────────────────────────────────────────────────────────
export default function DashboardView({ learner }) {
  const goal  = learner?.goal  || "fullstack-dev";
  const level = learner?.level || "Intermediate";
  const score = learner?.score ?? 7;
  const goalLabel = GOALS.find((g) => g.id === goal)?.label || "Full-Stack Developer";

  // Tutorial state
  // NOTE: In production, check localStorage.getItem("hasSeenDashboardTour")
  const [showTutorial, setShowTutorial] = useState(false);
  const [tutStep, setTutStep]     = useState(0);
  const [dontShow, setDontShow]   = useState(false);
  const [hasSeenTour, setHasSeenTour] = useState(false);

  useEffect(() => {
    // Simulate first-load check (would use localStorage in production)
    if (!hasSeenTour) {
      const timer = setTimeout(() => setShowTutorial(true), 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const closeTutorial = useCallback((markSeen) => {
    setShowTutorial(false);
    if (dontShow || markSeen) setHasSeenTour(true);
    setTutStep(0);
  }, [dontShow]);

  // ── Heatmap state — starts from Day 1 (today = first login) ──────────────
  // In production: persist to DB keyed by userId + date string
  const [heatmapData, setHeatmapData] = useState(() => buildEmptyYear());
  const [todayLogged, setTodayLogged] = useState(true); // today is already logged on mount

  // Simulate "user logs in today" — increments today's activity level (max 4)
  const logToday = () => {
    const todayStr = new Date().toDateString();
    setHeatmapData((prev) =>
      prev.map((d) =>
        d.date.toDateString() === todayStr
          ? { ...d, level: Math.min(d.level + 1, 4) }
          : d
      )
    );
    setTodayLogged(true);
    showToast("✅ Today's activity logged!");
  };

  // Component state
  const [expandedMilestone, setExpandedMilestone] = useState(null);
  const [weeklyGoal]  = useState(5);
  const [hoursLogged] = useState(3.5);
  const [toast, setToast] = useState(null);
  const toastRef = useRef(null);

  const showToast = (msg) => {
    if (toastRef.current) clearTimeout(toastRef.current);
    setToast(msg);
    toastRef.current = setTimeout(() => setToast(null), 3000);
  };

  // Derived data
  const radarData  = SKILL_RADAR_DATA[goal]  || DEFAULT_RADAR;
  const milestones = MILESTONES[goal]        || DEFAULT_MILESTONES;
  const nextAction = NEXT_ACTIONS[goal]      || DEFAULT_NEXT;
  const deadlines  = DEADLINES[goal]         || DEFAULT_DEADLINES;
  const aiInsight  = AI_INSIGHTS[goal]       || DEFAULT_AI_INSIGHT;
  const peerData   = PEER_DATA[level]        || PEER_DATA.Intermediate;
  const recoSnap   = RECO_SNAPSHOT[goal]     || DEFAULT_RECO;

  const overallPct = level === "Skilled" ? 42 : level === "Intermediate" ? 28 : 12;
  const streak = heatmapData.filter((d) => d.level > 0).length; // grows with logins
  const maxStreak = streak;
  const daysActive = heatmapData.filter((d) => d.level > 0).length;

  const levelBadge = { Basic: "bg-rose-900 text-rose-300 border-rose-700", Intermediate: "bg-amber-900 text-amber-300 border-amber-700", Skilled: "bg-emerald-900 text-emerald-300 border-emerald-700" };
  const weeklyPct  = Math.min(Math.round((hoursLogged / weeklyGoal) * 100), 100);
  const weeklyMsg  = weeklyPct >= 100 ? "🎉 Goal smashed! Incredible week." : weeklyPct >= 70 ? "🔥 Almost there — you\'re ahead of pace!" : weeklyPct >= 40 ? `⚡ ${(weeklyGoal - hoursLogged).toFixed(1)} hrs left to hit your goal.` : `📚 ${(weeklyGoal - hoursLogged).toFixed(1)} hrs remaining this week. You\'ve got this!`;
  const urgencyColor = { high: "text-rose-400 bg-rose-900/30 border-rose-800", medium: "text-amber-400 bg-amber-900/30 border-amber-800", low: "text-slate-400 bg-slate-800/50 border-slate-700" };
  const diffColor = { Beginner: "bg-emerald-900 text-emerald-300", Intermediate: "bg-amber-900 text-amber-300", Advanced: "bg-rose-900 text-rose-300" };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6 max-w-7xl mx-auto">

      {/* Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-slate-800 border border-emerald-700 text-emerald-300 px-5 py-3 rounded-2xl shadow-2xl text-sm font-semibold">
          {toast}
        </div>
      )}

      {/* Tutorial overlay */}
      {showTutorial && (
        <TutorialOverlay
          step={tutStep}
          totalSteps={TUTORIAL_STEPS.length}
          onNext={() => setTutStep((s) => s + 1)}
          onBack={() => setTutStep((s) => Math.max(0, s - 1))}
          onSkip={() => closeTutorial(false)}
          onFinish={() => closeTutorial(true)}
          dontShow={dontShow}
          setDontShow={setDontShow}
        />
      )}

      {/* ── SECTION 1: Summary Header ── */}
      <div id="section-header" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-emerald-600 flex items-center justify-center text-2xl font-bold shadow-lg">
              {goalLabel.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-bold text-white">Your Dashboard</h1>
                <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${levelBadge[level]}`}>{level}</span>
              </div>
              <p className="text-slate-400 text-sm mt-0.5">{goalLabel} · Assessment score: {score}/10</p>
            </div>
          </div>

          <div className="flex items-center gap-6 flex-wrap">
            {/* Overall progress */}
            <div className="text-center">
              <p className="text-4xl font-black text-emerald-400">{overallPct}%</p>
              <p className="text-xs text-slate-400 mt-0.5">Path Complete</p>
            </div>
            {/* Streak */}
            <div className="text-center">
              <p className="text-2xl font-bold text-orange-400">🔥 Day {daysActive}</p>
              <p className="text-xs text-slate-400">Active Day</p>
              <p className="text-xs text-slate-600">Since Day 1</p>
            </div>
            {/* Days active */}
            <div className="text-center">
              <p className="text-2xl font-bold text-violet-400">{daysActive}</p>
              <p className="text-xs text-slate-400">Total Days Active</p>
            </div>
            {/* Help button */}
            <button
              onClick={() => { setTutStep(0); setShowTutorial(true); }}
              className="w-9 h-9 rounded-full border border-slate-700 text-slate-400 hover:text-white hover:border-emerald-500 flex items-center justify-center text-sm transition-colors"
              title="Replay tutorial"
            >?</button>
          </div>
        </div>

        {/* Overall progress bar */}
        <div className="mt-5">
          <div className="flex justify-between text-xs text-slate-500 mb-1.5">
            <span>Overall path progress</span><span>{overallPct}%</span>
          </div>
          <div className="w-full bg-slate-800 rounded-full h-2.5">
            <div className="bg-gradient-to-r from-emerald-600 to-emerald-400 h-2.5 rounded-full transition-all duration-700"
              style={{ width: `${overallPct}%` }} />
          </div>
        </div>
      </div>

      {/* ── MAIN GRID ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

        {/* Heatmap — 2 cols */}
        <div id="section-heatmap" className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <div>
              <h2 className="text-base font-bold text-white">Learning Activity</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Day 1 started: {LOGIN_DATE.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} · Every login adds a square
              </p>
            </div>
            <button
              onClick={logToday}
              className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all active:scale-95"
            >
              <span>✅</span> Log Today's Activity
            </button>
          </div>
          <Heatmap data={heatmapData} loginDate={LOGIN_DATE} />
        </div>

        {/* Radar — 1 col */}
        <div id="section-radar" className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
          <h2 className="text-base font-bold text-white mb-1">Skill Radar</h2>
          <p className="text-xs text-slate-500 mb-4">Quiz baseline vs. current level</p>
          <RadarChart data={radarData} />
          <div className="flex items-center justify-center gap-4 mt-3">
            <div className="flex items-center gap-1.5 text-xs text-slate-400"><div className="w-3 h-0.5 bg-indigo-400 rounded" />Quiz baseline</div>
            <div className="flex items-center gap-1.5 text-xs text-slate-400"><div className="w-3 h-0.5 bg-emerald-400 rounded" />Current level</div>
          </div>
        </div>
      </div>

      {/* ── Milestone Tracker (full width) ── */}
      <div id="section-milestones" className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-6">
        <h2 className="text-base font-bold text-white mb-5">Milestone Tracker</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {milestones.map((m, i) => {
            const isExpanded = expandedMilestone === m.id;
            const statusColor = m.status === "completed" ? "border-emerald-700 bg-emerald-900/20" : m.status === "in-progress" ? "border-amber-700 bg-amber-900/20" : "border-slate-700 bg-slate-800/50";
            const barColor = m.status === "completed" ? "bg-emerald-500" : m.status === "in-progress" ? "bg-amber-400" : "bg-slate-700";
            const icon = m.status === "completed" ? "✓" : m.status === "in-progress" ? "▶" : "🔒";
            return (
              <div key={m.id}>
                <button
                  onClick={() => setExpandedMilestone(isExpanded ? null : m.id)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all hover:border-emerald-600 ${statusColor}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-slate-400">Phase {i + 1}</span>
                    <span className="text-sm">{icon}</span>
                  </div>
                  <p className="text-sm font-bold text-white mb-3 leading-snug">{m.title}</p>
                  <div className="w-full bg-slate-800 rounded-full h-1.5 mb-1">
                    <div className={`${barColor} h-1.5 rounded-full transition-all`} style={{ width: `${Math.max(m.pct, 2)}%` }} />
                  </div>
                  <p className="text-xs text-slate-500">{m.pct}% · {m.nodes.length} courses</p>
                </button>
                {isExpanded && (
                  <div className="mt-1 bg-slate-800 border border-slate-700 rounded-xl p-3 space-y-1.5">
                    {m.nodes.map((node, ni) => (
                      <div key={ni} className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                        {node}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Next Action (full width spotlight) ── */}
      <div id="section-nextaction" className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-slate-900 border border-emerald-700 rounded-2xl p-6 mb-6 shadow-[0_0_30px_rgba(52,211,153,0.1)]">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400 mb-2">⚡ Next Recommended Action</p>
            <h2 className="text-xl font-bold text-white mb-1">{nextAction.title}</h2>
            <p className="text-slate-300 text-sm mb-1">{nextAction.subtitle}</p>
            <p className="text-xs text-emerald-400">Estimated time: {nextAction.time}</p>
          </div>
          <button
            onClick={() => showToast("🚀 Opening your learning session...")}
            className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-bold px-6 py-3 rounded-xl transition-all hover:shadow-lg hover:shadow-emerald-500/30 active:scale-95 text-sm shrink-0"
          >
            Continue →
          </button>
        </div>
      </div>

      {/* ── 3-column grid: Reco + Weekly + AI Insight ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">

        {/* Recommendations Snapshot */}
        <div id="section-reco" className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-white">Recommended Courses</h2>
            <button className="text-xs text-emerald-400 hover:text-emerald-300 transition-colors" onClick={() => showToast("Opening recommendations...")}>View all →</button>
          </div>
          <div className="space-y-3">
            {recoSnap.map((r, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-slate-800 rounded-xl hover:bg-slate-750 transition-colors cursor-pointer group"
                onClick={() => showToast(`Opening: ${r.title}`)}>
                <div className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-sm shrink-0">📚</div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-white group-hover:text-emerald-300 transition-colors truncate">{r.title}</p>
                  <p className="text-xs text-slate-500">{r.provider}</p>
                </div>
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${diffColor[r.diff] || "bg-slate-700 text-slate-400"}`}>{r.diff}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly goal */}
        <div id="section-weekly" className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="text-sm font-bold text-white mb-1">Weekly Learning Goal</h2>
          <p className="text-xs text-slate-500 mb-5">Target: {weeklyGoal} hrs/week</p>

          {/* Ring */}
          <div className="relative w-28 h-28 mx-auto mb-4">
            <svg width="112" height="112" className="rotate-[-90deg]">
              <circle cx="56" cy="56" r="44" fill="none" stroke="#1e293b" strokeWidth="10" />
              <circle cx="56" cy="56" r="44" fill="none" stroke="#10b981" strokeWidth="10"
                strokeDasharray={`${2 * Math.PI * 44}`}
                strokeDashoffset={`${2 * Math.PI * 44 * (1 - weeklyPct / 100)}`}
                strokeLinecap="round" className="transition-all duration-700" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-xl font-black text-emerald-400">{hoursLogged}h</p>
              <p className="text-xs text-slate-500">/{weeklyGoal}h</p>
            </div>
          </div>

          <p className="text-xs text-center text-slate-300 leading-relaxed">{weeklyMsg}</p>

          <div className="mt-4 grid grid-cols-7 gap-0.5">
            {["M","T","W","T","F","S","S"].map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <div className={`w-full h-6 rounded-sm ${[1.2,0.8,1.5,0.5,0,0,0][i] > 0 ? "bg-emerald-700" : "bg-slate-800"}`}
                  style={{ opacity: [1.2,0.8,1.5,0.5,0,0,0][i] > 0 ? 0.4 + [1.2,0.8,1.5,0.5,0,0,0][i] * 0.4 : 1 }} />
                <span className="text-xs text-slate-600" style={{ fontSize: "9px" }}>{d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insight */}
        <div id="section-insight" className="bg-slate-900 border border-violet-900 rounded-2xl p-5 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-xl bg-violet-900 flex items-center justify-center text-sm">🤖</div>
            <div>
              <p className="text-xs font-bold text-violet-300">AI Insight</p>
              <p className="text-xs text-slate-500">Based on your activity</p>
            </div>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed flex-1">{aiInsight}</p>
          <button
            onClick={() => showToast("Opening AI Assistant chat...")}
            className="mt-4 w-full py-2 text-xs font-semibold border border-violet-700 text-violet-300 hover:bg-violet-900/50 rounded-xl transition-colors"
          >
            Ask AI Assistant →
          </button>
        </div>
      </div>

      {/* ── Peer Comparison + Deadlines ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Peer comparison */}
        <div id="section-peer" className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <h2 className="text-sm font-bold text-white mb-1">Peer Comparison</h2>
          <p className="text-xs text-slate-500 mb-5">Learners on the same path & level</p>

          <div className="flex items-end justify-between mb-2">
            <p className="text-4xl font-black text-emerald-400">{peerData.pct}%</p>
            <p className="text-xs text-slate-500">of peers</p>
          </div>
          <p className="text-sm text-slate-300 font-medium mb-4">{peerData.message}</p>

          {/* Percentile bar */}
          <div className="relative h-5 bg-slate-800 rounded-full overflow-hidden mb-2">
            <div className="h-full bg-gradient-to-r from-slate-700 to-emerald-700 rounded-full transition-all duration-700"
              style={{ width: `${peerData.pct}%` }} />
            <div className="absolute inset-0 flex items-center px-3">
              <span className="text-xs font-bold text-white" style={{ left: `${Math.max(peerData.pct - 4, 2)}%`, position: "absolute" }}>▲</span>
            </div>
          </div>
          <div className="flex justify-between text-xs text-slate-600">
            <span>0%</span><span>50%</span><span>100%</span>
          </div>
          <p className="text-xs text-slate-500 mt-3">{peerData.sub}</p>
        </div>

        {/* Upcoming deadlines */}
        <div id="section-deadlines" className="bg-slate-900 border border-slate-800 rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-white">Upcoming Deadlines</h2>
            <button className="text-xs text-slate-500 hover:text-emerald-400 transition-colors" onClick={() => showToast("Deadline settings coming soon!")}>
              + Add
            </button>
          </div>
          <div className="space-y-3">
            {deadlines.map((d) => (
              <div key={d.id} className={`flex items-start gap-3 p-3 rounded-xl border ${urgencyColor[d.urgency]}`}>
                <div className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 bg-current" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-200 leading-snug">{d.task}</p>
                  <p className="text-xs text-slate-500 mt-0.5">Due: {d.due}</p>
                </div>
                <button
                  onClick={() => showToast("✓ Marked as done!")}
                  className="text-xs text-slate-600 hover:text-emerald-400 transition-colors shrink-0"
                >✓</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
