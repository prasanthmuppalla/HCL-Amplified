import { useState, useRef, useEffect } from "react";
import { GOALS, GOAL_SKILLS, GOAL_COURSES } from "../data/goalData";

// ─── SMART RULE-BASED AI ENGINE ──────────────────────────────────────────────
// Fully client-side, no API needed. Uses the learner's real profile data
// (goal, level, skill scores) to generate contextual, personalized responses.

const TYPING_DELAY_MS = 800; // simulates AI "thinking"

function buildAIResponse(input, learner) {
  const msg = input.toLowerCase().trim();
  const goal = learner?.goal || "fullstack-dev";
  const level = learner?.level || "Basic";
  const score = learner?.score ?? 0;
  const goalLabel = GOALS.find((g) => g.id === goal)?.label || "your chosen field";
  const skills = GOAL_SKILLS[goal] || [];
  const skillScores = learner?.skillScores || {};

  // Find weakest and strongest skills
  const sorted = [...skills].sort((a, b) => (skillScores[a] ?? 0) - (skillScores[b] ?? 0));
  const weakest = sorted[0];
  const strongest = sorted[sorted.length - 1];
  const weakPct = skillScores[weakest] ?? 0;
  const strongPct = skillScores[strongest] ?? 0;

  // Get top 2 recommended courses for this goal/level
  const courses = GOAL_COURSES[goal]?.[level] || [];
  const topCourse = courses[0];
  const secondCourse = courses[1];

  // ── Intent matching ────────────────────────────────────────────────────────

  // Greetings
  if (/^(hi|hello|hey|hii|helo|howdy|sup|yo)\b/.test(msg)) {
    return `Hey! 👋 I'm PathMind AI, your personal learning assistant.\n\nYou're working toward **${goalLabel}** at the **${level}** level. I know your skill profile from your assessment — so I can give you advice that's actually specific to where you are.\n\nWhat can I help you with today? You can ask me about your learning path, which skills to focus on, course recommendations, or how long things will take.`;
  }

  // How are you / small talk
  if (/how are you|how r u|what('s| is) up|how do you do/.test(msg)) {
    return `I'm running great and ready to help you level up as a ${goalLabel}! 🚀\n\nYour streak is growing and you're making real progress. What learning question is on your mind?`;
  }

  // Who are you / what are you
  if (/who are you|what are you|what('s| is) your name|tell me about yourself/.test(msg)) {
    return `I'm **PathMind AI** — your personalized learning assistant built into this platform.\n\nI know your full profile:\n- Goal: ${goalLabel}\n- Assessed level: ${level} (score: ${score}/10)\n- Your strongest skill: ${strongest} (${strongPct}%)\n- Your biggest gap: ${weakest} (${weakPct}%)\n\nI use this to give you advice that's tailored to YOU, not generic tips. Ask me anything about your learning journey!`;
  }

  // Thank you
  if (/thank(s| you)|thx|ty\b|great|awesome|nice|helpful/.test(msg)) {
    return `Happy to help! 😊 Consistent learners like you who ask questions and stay curious are the ones who make it. Keep going — you're on the right track toward ${goalLabel}.\n\nAnything else I can help with?`;
  }

  // What should I learn / where to start / what's next
  if (/what should i (learn|study|do|start|focus)|where (do i|should i) start|what('s| is) next|next step|getting started/.test(msg)) {
    if (level === "Basic") {
      return `Since you're at the **Basic** level for ${goalLabel}, here's exactly where to start:\n\n1. **${weakest}** — your assessment shows this is your biggest gap (${weakPct}%). Fix this first.\n2. **${skills[0]}** — the absolute foundation for this path.\n3. Your top recommended course: **${topCourse?.title}** (${topCourse?.provider}) — ${topCourse?.duration}.\n\nFocus on one thing at a time. Trying to learn everything at once is the #1 mistake beginners make.`;
    }
    if (level === "Intermediate") {
      return `At the **Intermediate** level for ${goalLabel}, you should be moving from theory to application:\n\n1. **${weakest}** needs work (${weakPct}%) — close this gap before advancing.\n2. Start building real projects — they matter more than more courses at this stage.\n3. Your next recommended course: **${topCourse?.title}** by ${topCourse?.provider}.\n\nThe jump from Intermediate to Skilled happens through projects, not lectures.`;
    }
    return `At the **Skilled** level for ${goalLabel}, it's time to specialize and produce:\n\n1. You're already strong in **${strongest}** (${strongPct}%) — double down here.\n2. Your weakest area **${weakest}** (${weakPct}%) is holding you back from senior-level roles.\n3. Recommended next: **${topCourse?.title}** — this is an advanced specialization.\n\nAt this level, open-source contributions and portfolio projects will get you hired faster than any course.`;
  }

  // Skills / skill gaps / what skills
  if (/skill(s)?|gap|weak(ness|est)?|strong(est)?|improve|better at/.test(msg)) {
    const gapSkills = sorted.filter((s) => (skillScores[s] ?? 0) < 100);
    const masteredSkills = sorted.filter((s) => (skillScores[s] ?? 0) === 100);
    return `Here's your **skill breakdown** from your assessment:\n\n${skills.map((s) => {
      const pct = skillScores[s] ?? 0;
      const bar = pct === 100 ? "🟢 Mastered" : pct === 50 ? "🟡 Partial" : "🔴 Gap";
      return `• ${s}: ${bar} (${pct}%)`;
    }).join("\n")}\n\n**Priority:** Focus on **${weakest}** first — it's your biggest gap and likely blocking your path progression.\n\n${masteredSkills.length > 0 ? `You've already mastered **${masteredSkills.join(", ")}** — great work!` : "Keep pushing — mastery comes with practice."}`;
  }

  // Course recommendations
  if (/course|recommend|learn|resource|material|book|tutorial|video|udemy|coursera/.test(msg)) {
    const topThree = courses.slice(0, 3);
    return `Here are your **top recommended courses** for ${goalLabel} at the ${level} level:\n\n${topThree.map((c, i) => `**${i + 1}. ${c.title}**\n   • Provider: ${c.provider}\n   • Duration: ${c.duration}\n   • Why: ${c.reason}`).join("\n\n")}\n\nAll of these are chosen specifically for your level and skill gaps. Start with #1.`;
  }

  // How long / time / duration / timeline
  if (/how long|how much time|timeline|duration|months|weeks|finish|complete/.test(msg)) {
    const timeMap = { Basic: "5–6 months", Intermediate: "3–4 months", Skilled: "2–3 months" };
    const dailyMap = { Basic: "1–2 hours", Intermediate: "1.5–2 hours", Skilled: "2–3 hours" };
    return `At the **${level}** level for ${goalLabel}, here's a realistic timeline:\n\n• **Total path:** ${timeMap[level] || "4–5 months"} with consistent effort\n• **Daily commitment:** ${dailyMap[level] || "1–2 hours"}/day recommended\n• **Weekly goal:** 5–10 hours/week to stay on track\n\nThe #1 predictor of completion isn't talent — it's consistency. Even 45 minutes daily beats a 5-hour weekend session.\n\nYour Dashboard tracks your streak and weekly hours so you can stay accountable. 📊`;
  }

  // Learning path / roadmap / milestones
  if (/path|roadmap|milestone|stage|phase|journey|plan/.test(msg)) {
    const stageMap = {
      Basic: "Foundations → Core → Advanced → Capstone",
      Intermediate: "Core (unlocked) → Advanced → Capstone",
      Skilled: "Advanced (unlocked) → Capstone",
    };
    return `Your **personalized learning path** for ${goalLabel} is structured into 4 stages:\n\n**${stageMap[level] || "Foundations → Core → Advanced → Capstone"}**\n\nSince you're at ${level} level, your path starts at the appropriate stage — you won't waste time on things you already know.\n\nEach stage has:\n• **Skill nodes** you unlock by completing prerequisites\n• **Estimated time** per topic\n• **Real courses and resources** attached to each node\n\nHead to the **Learning Path tab** to see your interactive roadmap and mark progress. ✅`;
  }

  // Progress / how am I doing / stats
  if (/progress|how am i doing|stat|percentage|score|dashboard|streak|activity/.test(msg)) {
    const progressMap = { Skilled: 42, Intermediate: 28, Basic: 12 };
    const prog = progressMap[level] || 12;
    return `Here's a **progress snapshot** for your ${goalLabel} journey:\n\n• **Path completion:** ~${prog}%\n• **Assessment score:** ${score}/10\n• **Assessed level:** ${level}\n• **Strongest skill:** ${strongest} (${strongPct}%)\n• **Biggest gap:** ${weakest} (${weakPct}%)\n\nYou're ${prog < 25 ? "early in the journey — every step counts" : prog < 50 ? "building solid momentum now" : "more than halfway — keep pushing!"}.\n\nCheck your **Dashboard tab** for your activity heatmap, weekly goal tracker, and detailed skill radar chart. 📈`;
  }

  // Motivation / stuck / hard / difficult / give up / frustrated
  if (/stuck|hard|difficult|frustrat|give up|can't|cannot|struggle|help me|overwhelm|lost|confused/.test(msg)) {
    return `Feeling stuck is completely normal — it means you're at the edge of your current knowledge, which is exactly where growth happens. 💪\n\nHere's what I'd suggest:\n\n1. **Zoom out** — look at how far you've come, not just how far you have to go\n2. **Break it smaller** — what's the ONE thing blocking you right now? Focus only on that.\n3. **Build something tiny** — even a 10-line project reinforces concepts better than re-reading notes\n4. **Your specific gap:** ${weakest} (${weakPct}%) — let's tackle this one piece at a time\n\nWhat specific topic or concept is giving you trouble? Tell me and I'll explain it or find the right resource for you.`;
  }

  // Job / career / salary / interview / hire
  if (/job|career|hire|interview|salary|work|internship|placement|resume|cv|linkedin/.test(msg)) {
    const salaryMap = {
      "fullstack-dev": "$95K–$145K",
      "frontend-dev": "$85K–$130K",
      "backend-dev": "$90K–$140K",
      "devops-engineer": "$100K–$155K",
      "data-scientist": "$100K–$150K",
      "ai-ml-engineer": "$120K–$180K",
      "android-dev": "$90K–$140K",
      "ios-dev": "$90K–$145K",
      "cybersecurity": "$95K–$150K",
      "cloud-architect": "$120K–$175K",
    };
    const salary = salaryMap[goal] || "$90K–$140K";
    return `Great question about your ${goalLabel} career! Here's the real picture:\n\n**Market:**\n• Average salary range: ${salary}/year\n• Demand: High and growing in 2025–2026\n• Remote-friendly: Yes, very\n\n**To get hired:**\n1. **Portfolio projects** — 3 polished, deployed projects beats 10 certificates\n2. **GitHub activity** — recruiters look at your commit history\n3. **${weakest}** — fix this gap, it's likely to come up in technical interviews\n\n**Interview prep:** Your Learning Path's Capstone stage includes interview prep resources. Once you reach that stage, I can help you prepare.\n\nWhere are you in the process — actively applying, or still building skills?`;
  }

  // Comparison / difference between / vs
  if (/vs|versus|difference|compare|better|should i (use|learn|choose)/.test(msg)) {
    return `Great question! Comparing technologies is a common challenge for ${goalLabel} learners.\n\nMy recommendation: **don't get stuck in comparison paralysis**. At the ${level} level, the specific tool matters less than building depth in one thing first.\n\nFor your path (${goalLabel}), the recommended stack in your courses is already chosen for you based on what employers actually hire for.\n\nCan you tell me which two things you're comparing? I'll give you a specific answer.`;
  }

  // Project ideas / what to build
  if (/project|build|create|make|portfolio|app|website|practice/.test(msg)) {
    const projectMap = {
      Basic: [
        `A **personal portfolio website** — showcases ${skills[0]} skills`,
        `A **to-do app** — classic but teaches state management`,
        `A **weather dashboard** — uses real APIs and data display`,
      ],
      Intermediate: [
        `A **full-stack blog** with auth, CRUD, and a database`,
        `A **expense tracker** with charts and data visualization`,
        `A **clone of a popular app** (Twitter/Trello/Notion) — scoped down`,
      ],
      Skilled: [
        `A **SaaS micro-product** with Stripe payments and auth`,
        `An **open-source contribution** to a major project`,
        `A **real-time collaborative tool** (socket.io + backend)`,
      ],
    };
    const ideas = projectMap[level] || projectMap.Basic;
    return `Here are **project ideas** matched to your ${level} level as a ${goalLabel}:\n\n${ideas.map((p, i) => `${i + 1}. ${p}`).join("\n")}\n\nMy top pick for you right now: **${ideas[0]}**\n\nStart with the simplest version, get it deployed, then iterate. A live URL matters more than perfect code. 🚀`;
  }

  // Explain a concept (what is X, how does X work, explain X)
  if (/what is|what are|how does|how do|explain|define|meaning of|tell me about/.test(msg)) {
    // Extract the concept after "what is" etc.
    const conceptMatch = msg.match(/(?:what is|what are|how does|how do|explain|define|tell me about)\s+(.+)/);
    const concept = conceptMatch?.[1]?.replace(/\?/g, "").trim() || "that";
    return `Great question about **${concept}**! This is directly relevant to your ${goalLabel} path.\n\nI'm a rule-based assistant, so for deep technical explanations I'd point you to the best source rather than give you a shallow answer:\n\n📚 **Best resources for "${concept}":**\n• **MDN Web Docs** — for web standards\n• **official documentation** of the specific tool/language\n• **CS50 / MIT OpenCourseWare** — for computer science fundamentals\n\nYour recommended course **${topCourse?.title}** likely covers this topic if it's in your path.\n\nCan you give me a bit more context about what specifically you want to understand about ${concept}? I can point you to the exact lesson.`;
  }

  // Help / what can you do
  if (/help|what can you|what do you|commands|options/.test(msg)) {
    return `Here's everything I can help you with:\n\n🎯 **Your Path**\n• "What should I learn next?"\n• "Show me my skill gaps"\n• "How long will this take?"\n• "What's my learning path?"\n\n📚 **Courses & Resources**\n• "Recommend courses for me"\n• "What projects should I build?"\n• "Best resources for [topic]"\n\n📊 **Progress & Stats**\n• "How am I doing?"\n• "Show my progress"\n\n💼 **Career**\n• "What jobs can I get?"\n• "How do I prepare for interviews?"\n\n💡 **Concepts**\n• "What is [any concept]?"\n• "Explain [technology]"\n\nAll my answers are personalized to your **${goalLabel} / ${level}** profile. Just ask naturally!`;
  }

  // ── Default intelligent fallback ──────────────────────────────────────────
  // Generates a contextual response even for unrecognized inputs
  const fallbacks = [
    `That's an interesting question! As a ${level} ${goalLabel} learner, the most relevant thing I can tell you is: **focus on ${weakest}** right now — it's your biggest skill gap at ${weakPct}%.\n\nCould you be more specific about what you're trying to figure out? I can give better advice with a bit more context.`,
    `I want to make sure I give you useful advice. You're at the **${level}** level for ${goalLabel} with a score of ${score}/10.\n\nYour current focus should be **${weakest}** (${weakPct}%) — closing that gap will unblock the next stage in your path.\n\nTry asking: "What should I learn next?" or "Show me my skill gaps" for personalized guidance.`,
    `Good question! Let me relate this to your path: as a ${level} ${goalLabel} learner, the context matters.\n\nYour strongest area is **${strongest}** (${strongPct}%) and your biggest opportunity is **${weakest}** (${weakPct}%).\n\nType "help" to see everything I can assist with, or ask me something specific about your learning journey.`,
  ];

  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex gap-3">
      <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center text-xs font-bold text-violet-700 shrink-0">
        AI
      </div>
      <div className="bg-white border border-slate-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm flex items-center gap-1.5">
        <span className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
        <span className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
        <span className="w-2 h-2 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
      </div>
    </div>
  );
}

// Render message — handles **bold** and newlines
function MessageText({ text, isUser }) {
  return (
    <div className="space-y-1.5">
      {text.split("\n").map((line, i) => {
        if (line.trim() === "") return <div key={i} className="h-1" />;
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={i} className="leading-relaxed">
            {parts.map((part, j) =>
              part.startsWith("**") && part.endsWith("**")
                ? <strong key={j} className={isUser ? "text-white" : "text-slate-900"}>{part.slice(2, -2)}</strong>
                : part
            )}
          </p>
        );
      })}
    </div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export default function ChatView({ learner }) {
  const goal = learner?.goal;
  const level = learner?.level;
  const goalLabel = GOALS.find((g) => g.id === goal)?.label || "your goal";
  const skills = goal ? GOAL_SKILLS[goal] : [];
  const skillScores = learner?.skillScores || {};

  const getGreeting = () => {
    const sorted = [...skills].sort((a, b) => (skillScores[a] ?? 0) - (skillScores[b] ?? 0));
    const weakest = sorted[0];
    const strongest = sorted[sorted.length - 1];
    return `Hi! I'm **PathMind AI**, your personal learning assistant. 👋\n\nI can see you're working toward **${goalLabel}** at the **${level || "Basic"}** level. Your assessment gave me your full skill breakdown — so my advice will be specific to you.\n\nYour biggest opportunity right now: **${weakest}** — and your strongest skill to build on: **${strongest}**.\n\nWhat would you like to explore today?`;
  };

  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      text: getGreeting(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = (text) => {
    const trimmed = (text || input).trim();
    if (!trimmed || typing) return;

    setInput("");

    const userMsg = {
      id: Date.now(),
      role: "user",
      text: trimmed,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);

    // Simulate AI thinking delay
    const delay = TYPING_DELAY_MS + Math.random() * 400;
    setTimeout(() => {
      const responseText = buildAIResponse(trimmed, learner);
      const aiMsg = {
        id: Date.now() + 1,
        role: "assistant",
        text: responseText,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, aiMsg]);
      setTyping(false);
      setTimeout(() => inputRef.current?.focus(), 100);
    }, delay);
  };

  const suggestions = [
    "What should I learn next?",
    "Show me my skill gaps",
    "Recommend courses for me",
    "What projects should I build?",
    "How long will this take?",
    "How am I doing?",
  ];

  return (
    <div className="flex flex-col max-w-3xl mx-auto" style={{ height: "calc(100vh - 80px)" }}>

      {/* Header */}
      <div className="shrink-0 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center text-white font-bold text-sm shadow-md">
            AI
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800">PathMind AI</h1>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <p className="text-slate-500 text-xs">
                Personalized for {goalLabel} · {level} track
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-1 ${
              msg.role === "user"
                ? "bg-violet-500 text-white"
                : "bg-violet-100 text-violet-700"
            }`}>
              {msg.role === "user" ? "ME" : "AI"}
            </div>
            <div className={`max-w-lg rounded-2xl px-4 py-3 text-sm shadow-sm ${
              msg.role === "user"
                ? "bg-violet-600 text-white rounded-tr-sm"
                : "bg-white text-slate-700 border border-slate-100 rounded-tl-sm"
            }`}>
              <MessageText text={msg.text} isUser={msg.role === "user"} />
              <p className={`text-xs mt-2 ${msg.role === "user" ? "text-violet-200" : "text-slate-400"}`}>
                {msg.time}
              </p>
            </div>
          </div>
        ))}

        {typing && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Suggested prompts */}
      {messages.length <= 1 && !typing && (
        <div className="shrink-0 my-3 flex flex-wrap gap-2">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => sendMessage(s)}
              className="text-xs bg-violet-50 border border-violet-200 text-violet-700 px-3 py-1.5 rounded-full hover:bg-violet-100 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      {/* Input bar */}
      <div className="shrink-0 mt-3 flex gap-3 bg-white rounded-2xl shadow-sm border border-slate-200 p-3">
        <input
          ref={inputRef}
          className="flex-1 text-sm outline-none placeholder-slate-400 text-slate-700"
          placeholder={typing ? "PathMind is thinking..." : `Ask anything about your ${goalLabel} path...`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
          disabled={typing}
        />
        <button
          onClick={() => sendMessage()}
          disabled={typing || !input.trim()}
          className="bg-violet-600 hover:bg-violet-700 disabled:bg-slate-100 disabled:text-slate-400 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors flex items-center gap-1.5"
        >
          {typing
            ? <span className="w-4 h-4 border-2 border-violet-300 border-t-white rounded-full animate-spin" />
            : "Send"
          }
        </button>
      </div>
    </div>
  );
}
