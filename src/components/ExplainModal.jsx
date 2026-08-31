import { useState } from "react";
import { explainQA } from "../data/mockData";

export default function ExplainModal({ course, onClose }) {
  const [qaVisible, setQaVisible] = useState(null);
  const [askInput, setAskInput] = useState("");
  const [asked, setAsked] = useState(false);

  const handleAsk = () => {
    if (askInput.trim()) setAsked(true);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
        <div className="p-6 border-b border-slate-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg">🤖</span>
              <h2 className="font-bold text-slate-800">Why this recommendation?</h2>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
          </div>
        </div>
        <div className="p-6 space-y-5">
          <div className="bg-violet-50 rounded-xl p-4 border border-violet-100">
            <p className="text-sm font-semibold text-violet-700 mb-1">{course?.title}</p>
            <p className="text-sm text-slate-600">{course?.reason}</p>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Match Factors</p>
            <div className="space-y-2">
              {["Interest alignment", "Skill gap coverage", "Peer learning patterns", "Career goal fit"].map((factor, i) => (
                <div key={factor} className="flex items-center gap-3">
                  <div className="flex-1 bg-slate-100 rounded-full h-2">
                    <div className="bg-violet-500 h-2 rounded-full" style={{ width: `${[98, 85, 70, 92][i]}%` }} />
                  </div>
                  <span className="text-xs text-slate-500 w-36">{factor}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-3">Common Questions</p>
            <div className="space-y-2">
              {explainQA.map((qa, i) => (
                <div key={i} className="border border-slate-100 rounded-xl overflow-hidden">
                  <button
                    className="w-full text-left px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50 flex justify-between items-center"
                    onClick={() => setQaVisible(qaVisible === i ? null : i)}
                  >
                    {qa.q}
                    <span className="text-slate-400">{qaVisible === i ? "▲" : "▼"}</span>
                  </button>
                  {qaVisible === i && <div className="px-4 pb-3 text-sm text-slate-600 bg-slate-50">{qa.a}</div>}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Ask the Assistant</p>
            {asked ? (
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-3 text-sm text-emerald-700">
                Great question! Based on your profile, this is the best fit for your current stage. I'll keep refining recommendations as you progress.
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  className="flex-1 border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-violet-300"
                  placeholder="Ask anything about this recommendation..."
                  value={askInput}
                  onChange={(e) => setAskInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAsk()}
                />
                <button onClick={handleAsk} className="bg-violet-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-violet-700 transition-colors">Ask</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
