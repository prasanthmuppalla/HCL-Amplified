// CourseDocView — full-screen course documentation modal
// Opens when user clicks "Start Now" on a learning path node

export default function CourseDocView({ node, onClose, onMarkComplete }) {
  const doc = node.courseDoc;
  if (!doc) return null;

  const levelColor = {
    Beginner:     "bg-emerald-100 text-emerald-700",
    Intermediate: "bg-amber-100 text-amber-700",
    Advanced:     "bg-rose-100 text-rose-700",
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-start justify-end overflow-hidden" onClick={onClose}>
      <div
        className="w-full max-w-3xl h-full bg-white shadow-2xl overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* ── Hero header ── */}
        <div className="bg-gradient-to-br from-slate-900 to-violet-900 text-white p-8 shrink-0">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 flex-wrap mb-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-violet-300">{node.stage}</span>
                <span className="text-violet-400">·</span>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${levelColor[doc.level] || "bg-slate-100 text-slate-600"}`}>{doc.level}</span>
              </div>
              <h1 className="text-2xl font-bold leading-snug mb-1">{node.title}</h1>
              <p className="text-slate-300 text-sm leading-relaxed">{doc.tagline}</p>
            </div>
            <button onClick={onClose} className="text-white/50 hover:text-white text-2xl leading-none shrink-0 mt-1">×</button>
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap gap-4 text-sm text-slate-300 mt-4">
            <span>⏱ {node.estimatedTime}</span>
            <span>⭐ {doc.rating} ({doc.reviews} reviews)</span>
            <span>📚 {doc.totalLessons} lessons</span>
            <span>🎯 {doc.projects} hands-on projects</span>
            <span>🏷 {doc.provider}</span>
          </div>
        </div>

        {/* ── Body ── */}
        <div className="flex-1 p-8 space-y-8">

          {/* What you'll learn */}
          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-violet-100 flex items-center justify-center text-violet-600 text-sm">✦</span>
              What You'll Learn
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {doc.learningOutcomes.map((outcome, i) => (
                <div key={i} className="flex items-start gap-2.5 bg-violet-50 border border-violet-100 rounded-xl p-3">
                  <span className="text-violet-500 font-bold text-sm shrink-0 mt-0.5">✓</span>
                  <p className="text-sm text-slate-700 leading-snug">{outcome}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Curriculum */}
          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-sky-100 flex items-center justify-center text-sky-600 text-sm">📖</span>
              Curriculum
            </h2>
            <div className="space-y-2">
              {doc.curriculum.map((chapter, i) => (
                <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 bg-slate-50">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-slate-200 text-slate-600 text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                      <span className="text-sm font-semibold text-slate-800">{chapter.title}</span>
                    </div>
                    <span className="text-xs text-slate-400 shrink-0">{chapter.duration}</span>
                  </div>
                  <div className="px-4 py-3 bg-white space-y-1.5">
                    {chapter.topics.map((topic, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm text-slate-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-300 shrink-0" />
                        {topic}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Hands-on projects */}
          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-600 text-sm">🛠</span>
              Hands-On Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {doc.projectList.map((proj, i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-xl p-4 hover:border-violet-300 transition-colors">
                  <p className="text-sm font-semibold text-slate-800 mb-1">{proj.name}</p>
                  <p className="text-xs text-slate-500 leading-snug">{proj.description}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {proj.tags.map((t) => (
                      <span key={t} className="text-xs bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Resources / Links */}
          <section>
            <h2 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="w-7 h-7 rounded-lg bg-amber-100 flex items-center justify-center text-amber-600 text-sm">🔗</span>
              Resources & Links
            </h2>
            <div className="space-y-2">
              {doc.resourceLinks.map((r, i) => (
                <div key={i} className="flex items-start gap-3 bg-white border border-slate-100 rounded-xl p-3 hover:border-violet-200 transition-colors group">
                  <span className="text-lg shrink-0">{r.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-800 group-hover:text-violet-600 transition-colors">{r.name}</p>
                    <p className="text-xs text-slate-400">{r.type} · {r.free ? "Free" : "Paid"}</p>
                  </div>
                  <span className="text-xs text-slate-300 bg-slate-50 px-2 py-1 rounded-lg shrink-0">{r.duration}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Prerequisites */}
          {doc.prerequisites?.length > 0 && (
            <section>
              <h2 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-rose-100 flex items-center justify-center text-rose-600 text-sm">⚡</span>
                Prerequisites
              </h2>
              <div className="flex flex-wrap gap-2">
                {doc.prerequisites.map((p, i) => (
                  <span key={i} className="text-sm bg-rose-50 border border-rose-200 text-rose-700 px-3 py-1.5 rounded-full">{p}</span>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* ── Sticky action footer ── */}
        <div className="shrink-0 border-t border-slate-100 bg-white p-5 flex gap-3">
          {node.status !== "completed" ? (
            <>
              <button
                onClick={onClose}
                className="px-5 py-3 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={() => { onMarkComplete(node.id, "completed"); onClose(); }}
                className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm transition-colors"
              >
                ✓ Mark as Complete
              </button>
            </>
          ) : (
            <div className="flex-1 py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold rounded-xl text-sm text-center">
              ✓ Already Completed
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
