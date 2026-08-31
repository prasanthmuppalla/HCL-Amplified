import { useState, useEffect, useRef } from "react";
import { GOALS } from "../data/goalData";

// ─── DATA MODEL ──────────────────────────────────────────────────────────────
// Skill tree for "Full Stack Developer" (used as the canonical demo).
// Each goal maps to the same shape; we use fullstack-dev as the rich example.
// status seed is computed from skillLevel at runtime — do not rely on these values.

const SKILL_TREE = {
  "fullstack-dev": [
    // ── STAGE 1: FOUNDATIONS ──────────────────────────────────────────────
    {
      id: "fs-1", stage: "Foundations", title: "HTML & CSS Essentials",
      description: "Master semantic HTML5 and modern CSS including Flexbox, Grid, and responsive design. The non-negotiable starting point for every web developer.",
      estimatedTime: "3 weeks", prerequisites: [],
      resources: ["freeCodeCamp: Responsive Web Design", "CSS-Tricks Complete Guide to Flexbox", "Kevin Powell CSS YouTube Channel", "MDN Web Docs — HTML Reference"],
      stageIndex: 0,
    },
    {
      id: "fs-2", stage: "Foundations", title: "JavaScript Fundamentals",
      description: "Core JavaScript: variables, functions, DOM manipulation, events, ES6+ syntax (arrow functions, destructuring, modules). Build 3 small interactive projects.",
      estimatedTime: "4 weeks", prerequisites: ["fs-1"],
      resources: ["The Odin Project — JavaScript Basics", "javascript.info — The Modern JavaScript Tutorial", "Eloquent JavaScript (free book)", "30 Days of JavaScript (Challenge)"],
      stageIndex: 0,
    },
    {
      id: "fs-3", stage: "Foundations", title: "Git & Version Control",
      description: "Git fundamentals: branching, merging, rebasing, pull requests, and GitHub workflows. Every professional developer uses Git daily — learn it early.",
      estimatedTime: "1 week", prerequisites: ["fs-1"],
      resources: ["Pro Git Book (free)", "GitHub Learning Lab", "Atlassian Git Tutorials", "Git Branching — Interactive Tutorial (learngitbranching.js.org)"],
      stageIndex: 0,
    },
    // ── STAGE 2: CORE ─────────────────────────────────────────────────────
    {
      id: "fs-4", stage: "Core", title: "React — UI Framework",
      description: "Build dynamic UIs with React: components, props, state, hooks (useState, useEffect, useContext), React Router, and component lifecycle. Build a full CRUD UI.",
      estimatedTime: "5 weeks", prerequisites: ["fs-2"],
      resources: ["React Official Docs + Tutorial", "Udemy: React — The Complete Guide (Maximilian)", "Full Stack Open Part 1–2", "Scrimba React Course (free)"],
      stageIndex: 1,
    },
    {
      id: "fs-5", stage: "Core", title: "Node.js & Express",
      description: "Server-side JavaScript with Node.js. Build REST APIs with Express, handle routing, middleware, file I/O, and environment configuration.",
      estimatedTime: "3 weeks", prerequisites: ["fs-2"],
      resources: ["The Odin Project — NodeJS Path", "Node.js Official Docs", "Traversy Media: Node.js Crash Course", "Full Stack Open Part 3"],
      stageIndex: 1,
    },
    {
      id: "fs-6", stage: "Core", title: "SQL & PostgreSQL",
      description: "Relational databases: schema design, CRUD queries, JOINs, indexes, transactions, and connecting a database to a Node.js API using an ORM (Prisma or Sequelize).",
      estimatedTime: "3 weeks", prerequisites: ["fs-3"],
      resources: ["Mode Analytics SQL Tutorial (free)", "Udemy: SQL & PostgreSQL Complete Guide", "Prisma ORM Documentation", "PostgreSQL Official Tutorial"],
      stageIndex: 1,
    },
    {
      id: "fs-7", stage: "Core", title: "TypeScript Essentials",
      description: "Add type safety to JavaScript: interfaces, generics, utility types, and integrating TypeScript into React and Node.js projects. Required at most modern companies.",
      estimatedTime: "2 weeks", prerequisites: ["fs-4"],
      resources: ["TypeScript Official Handbook", "Udemy: TypeScript — The Complete Guide", "Matt Pocock's Total TypeScript (free exercises)", "React TypeScript Cheatsheet"],
      stageIndex: 1,
    },
    // ── STAGE 3: ADVANCED ─────────────────────────────────────────────────
    {
      id: "fs-8", stage: "Advanced", title: "Full-Stack Integration",
      description: "Connect React frontend to a Node/Express backend with a PostgreSQL database. Implement auth (JWT + refresh tokens), protected routes, and full CRUD operations end-to-end.",
      estimatedTime: "4 weeks", prerequisites: ["fs-4", "fs-5", "fs-6"],
      resources: ["Full Stack Open Part 4–5", "Udemy: MERN Stack Front to Back", "JWT.io Documentation", "Passport.js Strategy Docs"],
      stageIndex: 2,
    },
    {
      id: "fs-9", stage: "Advanced", title: "Next.js & SSR/SSG",
      description: "Production-grade React with Next.js: App Router, Server Components, Server Actions, SSR, SSG, ISR, image optimization, and deployment to Vercel.",
      estimatedTime: "3 weeks", prerequisites: ["fs-7"],
      resources: ["Next.js Official Tutorial", "Udemy: Next.js 14 Complete Guide", "Vercel Deployment Docs", "Josh Tried Coding — Next.js Projects"],
      stageIndex: 2,
    },
    {
      id: "fs-10", stage: "Advanced", title: "Testing & Code Quality",
      description: "Unit testing with Vitest/Jest, component testing with React Testing Library, E2E testing with Playwright or Cypress. CI integration and code quality tooling.",
      estimatedTime: "2 weeks", prerequisites: ["fs-8"],
      resources: ["Testing JavaScript (Kent C. Dodds)", "Vitest Documentation", "Playwright Docs", "Kent C. Dodds Blog — Testing Principles"],
      stageIndex: 2,
    },
    {
      id: "fs-11", stage: "Advanced", title: "DevOps & Deployment",
      description: "Docker containers, GitHub Actions CI/CD pipeline, deploy to AWS EC2 / Railway / Fly.io. Environment management, secrets handling, and production monitoring.",
      estimatedTime: "2 weeks", prerequisites: ["fs-8"],
      resources: ["Docker for Beginners (Udemy)", "GitHub Actions Official Docs", "Fly.io Deploy Guide", "AWS Elastic Beanstalk Tutorial"],
      stageIndex: 2,
    },
    // ── STAGE 4: CAPSTONE ─────────────────────────────────────────────────
    {
      id: "fs-12", stage: "Capstone", title: "Capstone: SaaS Product Build",
      description: "Build a production-quality SaaS application end-to-end: auth, billing (Stripe), dashboard, real-time features, mobile-responsive design, and deployed to a live URL.",
      estimatedTime: "6 weeks", prerequisites: ["fs-9", "fs-10", "fs-11"],
      resources: ["Stripe Payments Documentation", "Socket.io for Real-time Features", "Resend Email API", "shadcn/ui Component Library"],
      stageIndex: 3,
    },
    {
      id: "fs-13", stage: "Capstone", title: "Portfolio & Job Prep",
      description: "Publish 3 polished portfolio projects to GitHub with READMEs and live demos. Optimize LinkedIn, write a technical resume, and practice system design + coding interviews.",
      estimatedTime: "3 weeks", prerequisites: ["fs-12"],
      resources: ["Gergely Orosz — The Pragmatic Engineer (Tech Resume)", "System Design Primer (GitHub)", "Neetcode.io — Coding Interview Prep", "Interviewing.io — Mock Interviews"],
      stageIndex: 3,
    },
  ],

  // Thin mappings for other goals — same shape, fewer nodes
  "frontend-dev": [
    { id:"fe-1", stage:"Foundations", title:"HTML5 & CSS3",             description:"Semantic markup, Flexbox, Grid, animations, and responsive design fundamentals.", estimatedTime:"3 weeks", prerequisites:[], resources:["freeCodeCamp Responsive Web Design","Kevin Powell CSS","MDN Docs"], stageIndex:0 },
    { id:"fe-2", stage:"Foundations", title:"JavaScript Core",          description:"ES6+, DOM manipulation, async/await, fetch API and browser APIs.", estimatedTime:"4 weeks", prerequisites:["fe-1"], resources:["javascript.info","Odin Project JS","30 Days of JavaScript"], stageIndex:0 },
    { id:"fe-3", stage:"Foundations", title:"Git & GitHub",             description:"Version control fundamentals and GitHub collaboration workflows.", estimatedTime:"1 week", prerequisites:["fe-1"], resources:["Pro Git Book","GitHub Learning Lab"], stageIndex:0 },
    { id:"fe-4", stage:"Core",        title:"React Fundamentals",       description:"Components, hooks, state management with Context and Zustand.", estimatedTime:"5 weeks", prerequisites:["fe-2"], resources:["React Docs","Scrimba React","Full Stack Open Pt 1-2"], stageIndex:1 },
    { id:"fe-5", stage:"Core",        title:"TypeScript",               description:"Type-safe React: interfaces, generics, utility types.", estimatedTime:"2 weeks", prerequisites:["fe-4"], resources:["TypeScript Handbook","Total TypeScript"], stageIndex:1 },
    { id:"fe-6", stage:"Core",        title:"CSS Architecture",         description:"CSS Modules, Tailwind CSS, styled-components, and design systems.", estimatedTime:"2 weeks", prerequisites:["fe-3"], resources:["Tailwind CSS Docs","CSS-Tricks","Storybook Docs"], stageIndex:1 },
    { id:"fe-7", stage:"Advanced",    title:"Next.js & Performance",    description:"SSR, SSG, Core Web Vitals, image optimization and lazy loading.", estimatedTime:"3 weeks", prerequisites:["fe-5","fe-6"], resources:["Next.js Docs","Web.dev Performance","Lighthouse CI"], stageIndex:2 },
    { id:"fe-8", stage:"Advanced",    title:"Testing",                  description:"Unit, integration and E2E testing with Vitest, RTL, and Playwright.", estimatedTime:"2 weeks", prerequisites:["fe-7"], resources:["Testing JavaScript","Playwright Docs","Kent C. Dodds Blog"], stageIndex:2 },
    { id:"fe-9", stage:"Capstone",    title:"Design System & Portfolio", description:"Build and publish a component library on npm and 3 portfolio projects.", estimatedTime:"4 weeks", prerequisites:["fe-8"], resources:["shadcn/ui","Storybook","Radix UI"], stageIndex:3 },
  ],

  "backend-dev": [
    { id:"be-1", stage:"Foundations", title:"JavaScript / Python Basics", description:"Core programming: variables, control flow, functions, error handling.", estimatedTime:"3 weeks", prerequisites:[], resources:["javascript.info","Python for Everybody","Codecademy"], stageIndex:0 },
    { id:"be-2", stage:"Foundations", title:"SQL & Databases",           description:"Relational DB design, CRUD, JOINs, indexes, transactions.", estimatedTime:"3 weeks", prerequisites:["be-1"], resources:["Mode SQL Tutorial","PostgreSQL Docs","Prisma Docs"], stageIndex:0 },
    { id:"be-3", stage:"Core",        title:"REST API Design",           description:"Build RESTful APIs with Express/FastAPI, status codes, versioning, OpenAPI.", estimatedTime:"3 weeks", prerequisites:["be-1","be-2"], resources:["Express.js Guide","FastAPI Docs","REST API Design Best Practices"], stageIndex:1 },
    { id:"be-4", stage:"Core",        title:"Auth & Security",           description:"JWT, OAuth2, bcrypt, rate limiting, OWASP Top 10.", estimatedTime:"2 weeks", prerequisites:["be-3"], resources:["JWT.io","OWASP Cheat Sheets","Auth0 Blog"], stageIndex:1 },
    { id:"be-5", stage:"Advanced",    title:"System Design",             description:"Scalability, caching (Redis), message queues (Kafka), distributed systems.", estimatedTime:"4 weeks", prerequisites:["be-4"], resources:["Designing Data-Intensive Apps","System Design Primer","Redis Docs"], stageIndex:2 },
    { id:"be-6", stage:"Advanced",    title:"Microservices & Containers", description:"Docker, Kubernetes basics, service communication patterns.", estimatedTime:"3 weeks", prerequisites:["be-5"], resources:["Docker Docs","K8s Tutorial","Microservices.io"], stageIndex:2 },
    { id:"be-7", stage:"Capstone",    title:"Production API Capstone",   description:"Build, test, document and deploy a production-grade API.", estimatedTime:"4 weeks", prerequisites:["be-6"], resources:["OpenAPI 3.0","Railway Deploy","Datadog Monitoring"], stageIndex:3 },
  ],

  "devops-engineer": [
    { id:"do-1", stage:"Foundations", title:"Linux & Shell Scripting",   description:"Linux filesystem, permissions, bash scripting, process management.", estimatedTime:"2 weeks", prerequisites:[], resources:["Linux Command Line Basics","Bash Scripting Tutorial","The Linux Command Line (book)"], stageIndex:0 },
    { id:"do-2", stage:"Foundations", title:"Networking Basics",         description:"TCP/IP, DNS, HTTP, subnets, firewalls, load balancers.", estimatedTime:"2 weeks", prerequisites:["do-1"], resources:["Networking Fundamentals — Pluralsight","Computer Networking — Kurose & Ross"], stageIndex:0 },
    { id:"do-3", stage:"Core",        title:"Docker & Containers",       description:"Images, containers, volumes, networking, Docker Compose.", estimatedTime:"2 weeks", prerequisites:["do-1","do-2"], resources:["Docker Official Docs","Play with Docker","Bret Fisher Docker Course"], stageIndex:1 },
    { id:"do-4", stage:"Core",        title:"CI/CD Pipelines",           description:"GitHub Actions, pipeline design, automated testing and deployment.", estimatedTime:"2 weeks", prerequisites:["do-3"], resources:["GitHub Actions Docs","Jenkins Docs","DevOps Toolkit"], stageIndex:1 },
    { id:"do-5", stage:"Core",        title:"Cloud Platforms (AWS)",     description:"EC2, S3, IAM, VPC, RDS, Lambda fundamentals and AWS CLI.", estimatedTime:"3 weeks", prerequisites:["do-2"], resources:["AWS Cloud Practitioner","Stephane Maarek AWS","Cloud Guru"], stageIndex:1 },
    { id:"do-6", stage:"Advanced",    title:"Kubernetes",                description:"Pods, deployments, services, Helm, RBAC, and cluster management.", estimatedTime:"4 weeks", prerequisites:["do-3","do-5"], resources:["K8s Official Tutorial","CKA Study Guide","Nana K8s Course"], stageIndex:2 },
    { id:"do-7", stage:"Advanced",    title:"IaC with Terraform",        description:"Terraform modules, state management, workspaces and AWS provisioning.", estimatedTime:"3 weeks", prerequisites:["do-5"], resources:["Terraform Docs","HashiCorp Learn","Udemy Terraform Course"], stageIndex:2 },
    { id:"do-8", stage:"Capstone",    title:"Production Infrastructure", description:"Design and deploy a full cloud infrastructure with CI/CD, monitoring and IaC.", estimatedTime:"4 weeks", prerequisites:["do-6","do-7"], resources:["AWS Well-Architected","Prometheus + Grafana","PagerDuty SRE Guide"], stageIndex:3 },
  ],

  "data-scientist": [
    { id:"ds-1", stage:"Foundations", title:"Python for Data Science",   description:"NumPy, Pandas, data cleaning, EDA fundamentals.", estimatedTime:"3 weeks", prerequisites:[], resources:["Python for Everybody","Kaggle Python Course","freeCodeCamp Data Analysis"], stageIndex:0 },
    { id:"ds-2", stage:"Foundations", title:"Statistics & Probability",  description:"Distributions, hypothesis testing, regression, p-values.", estimatedTime:"3 weeks", prerequisites:["ds-1"], resources:["Khan Academy Statistics","StatQuest YouTube","Think Stats (book)"], stageIndex:0 },
    { id:"ds-3", stage:"Core",        title:"Machine Learning",          description:"Supervised and unsupervised ML with scikit-learn. Model evaluation, cross-validation.", estimatedTime:"5 weeks", prerequisites:["ds-1","ds-2"], resources:["ML Specialization (Andrew Ng)","Hands-On ML (book)","Kaggle ML Courses"], stageIndex:1 },
    { id:"ds-4", stage:"Core",        title:"SQL & Data Wrangling",      description:"Window functions, CTEs, query optimization and joining large datasets.", estimatedTime:"2 weeks", prerequisites:["ds-2"], resources:["Mode Analytics SQL","Advanced SQL Udemy","dbt Learn"], stageIndex:1 },
    { id:"ds-5", stage:"Advanced",    title:"Deep Learning",             description:"Neural networks, CNNs, RNNs, PyTorch/TensorFlow.", estimatedTime:"5 weeks", prerequisites:["ds-3"], resources:["Deep Learning Specialization","fast.ai","PyTorch Tutorials"], stageIndex:2 },
    { id:"ds-6", stage:"Advanced",    title:"MLOps & Deployment",        description:"MLflow, model serving, feature stores, CI/CD for ML.", estimatedTime:"3 weeks", prerequisites:["ds-5"], resources:["MLOps Specialization","MLflow Docs","Full Stack Deep Learning"], stageIndex:2 },
    { id:"ds-7", stage:"Capstone",    title:"AI Project Capstone",       description:"End-to-end ML project: data pipeline, training, serving, and monitoring.", estimatedTime:"5 weeks", prerequisites:["ds-4","ds-6"], resources:["Kaggle Competitions","Weights & Biases","Hugging Face Spaces"], stageIndex:3 },
  ],

  "ai-ml-engineer": [
    { id:"ai-1", stage:"Foundations", title:"Python & Math Foundations", description:"Python, linear algebra, calculus, probability for ML.", estimatedTime:"3 weeks", prerequisites:[], resources:["Mathematics for ML (Coursera)","3Blue1Brown Linear Algebra","Python Docs"], stageIndex:0 },
    { id:"ai-2", stage:"Core",        title:"Deep Learning with PyTorch", description:"Tensors, autograd, CNNs, training loops, transfer learning.", estimatedTime:"5 weeks", prerequisites:["ai-1"], resources:["PyTorch Official Tutorial","fast.ai","Deep Learning Specialization"], stageIndex:1 },
    { id:"ai-3", stage:"Core",        title:"NLP & Transformers",        description:"Tokenization, attention mechanism, BERT, GPT fine-tuning.", estimatedTime:"4 weeks", prerequisites:["ai-2"], resources:["HuggingFace NLP Course","CS224N Stanford","Attention Is All You Need (paper)"], stageIndex:1 },
    { id:"ai-4", stage:"Advanced",    title:"LLM Engineering",           description:"RAG, LangChain, vector databases, agents, LLM evaluation.", estimatedTime:"4 weeks", prerequisites:["ai-3"], resources:["LangChain Docs","LlamaIndex Docs","DeepLearning.AI Short Courses"], stageIndex:2 },
    { id:"ai-5", stage:"Advanced",    title:"MLOps & Production AI",     description:"Model deployment, drift monitoring, feature pipelines, Kubernetes for ML.", estimatedTime:"3 weeks", prerequisites:["ai-3"], resources:["MLOps Specialization","MLflow","Full Stack Deep Learning"], stageIndex:2 },
    { id:"ai-6", stage:"Capstone",    title:"AI Product Capstone",       description:"Build and deploy an LLM-powered product with a real user interface.", estimatedTime:"5 weeks", prerequisites:["ai-4","ai-5"], resources:["Vercel AI SDK","Hugging Face Spaces","Streamlit"], stageIndex:3 },
  ],
};

// Generate skill tree for goals without a custom tree — uses a generic 4-stage shape
const DEFAULT_TREE = (prefix) => [
  { id:`${prefix}-1`, stage:"Foundations", title:"Core Fundamentals",  description:"Build the foundational knowledge base required for this role.", estimatedTime:"3 weeks", prerequisites:[], resources:["Official Documentation","freeCodeCamp","YouTube Crash Course"], stageIndex:0 },
  { id:`${prefix}-2`, stage:"Foundations", title:"Tools & Environment", description:"Set up your development environment and learn the essential tooling.", estimatedTime:"1 week",  prerequisites:[`${prefix}-1`], resources:["Official Setup Guide","VS Code Extensions","CLI Basics"], stageIndex:0 },
  { id:`${prefix}-3`, stage:"Core",        title:"Core Skill 1",       description:"Deep dive into the primary technical competency for this track.", estimatedTime:"4 weeks", prerequisites:[`${prefix}-1`], resources:["Primary Course","Official Docs","Practice Projects"], stageIndex:1 },
  { id:`${prefix}-4`, stage:"Core",        title:"Core Skill 2",       description:"Second major skill area — builds directly on the first core module.", estimatedTime:"3 weeks", prerequisites:[`${prefix}-3`], resources:["Udemy Course","Video Series","Labs"], stageIndex:1 },
  { id:`${prefix}-5`, stage:"Advanced",    title:"Advanced Application", description:"Apply skills in real-world scenarios, integrations and complex problems.", estimatedTime:"4 weeks", prerequisites:[`${prefix}-3`,`${prefix}-4`], resources:["Advanced Course","Case Studies","Open Source Contribution"], stageIndex:2 },
  { id:`${prefix}-6`, stage:"Capstone",    title:"Capstone Project",    description:"Build, document and deploy a portfolio-quality project for this role.", estimatedTime:"4 weeks", prerequisites:[`${prefix}-5`], resources:["GitHub Pages","LinkedIn Portfolio Guide","Interview Prep"], stageIndex:3 },
];

// Map goal id → skill tree
function getSkillTree(goalId) {
  if (SKILL_TREE[goalId]) return SKILL_TREE[goalId];
  // derive a prefix from goal id
  const prefix = goalId.split("-").map(w => w[0]).join("");
  return DEFAULT_TREE(prefix);
}

// Seed initial statuses based on level
// Basic: Foundations unlocked, rest locked
// Intermediate: Foundations completed, Core unlocked, rest locked
// Skilled: Foundations+Core completed, Advanced unlocked, rest locked
function seedStatuses(nodes, level) {
  const stageOrder = { Foundations: 0, Core: 1, Advanced: 2, Capstone: 3 };
  const levelStartStage = { Basic: 0, Intermediate: 1, Skilled: 2 };
  const startStage = levelStartStage[level] ?? 0;

  return nodes.map((n) => {
    const s = stageOrder[n.stage] ?? 0;
    if (s < startStage) return { ...n, status: "completed" };
    if (s === startStage && n.prerequisites.length === 0) return { ...n, status: "unlocked" };
    if (s === startStage) return { ...n, status: "unlocked" }; // all in start stage start unlocked
    return { ...n, status: "locked" };
  });
}

const STAGES = ["Foundations", "Core", "Advanced", "Capstone"];

const STAGE_COLORS = {
  Foundations: { bg: "bg-sky-500",    ring: "ring-sky-400",    light: "bg-sky-50 border-sky-200",    text: "text-sky-700",    badge: "bg-sky-100 text-sky-700",    line: "bg-sky-200",    icon: "🧱" },
  Core:        { bg: "bg-violet-500", ring: "ring-violet-400", light: "bg-violet-50 border-violet-200", text: "text-violet-700", badge: "bg-violet-100 text-violet-700", line: "bg-violet-200", icon: "⚡" },
  Advanced:    { bg: "bg-amber-500",  ring: "ring-amber-400",  light: "bg-amber-50 border-amber-200",  text: "text-amber-700",  badge: "bg-amber-100 text-amber-700",  line: "bg-amber-200",  icon: "🚀" },
  Capstone:    { bg: "bg-emerald-500",ring: "ring-emerald-400",light: "bg-emerald-50 border-emerald-200",text: "text-emerald-700",badge: "bg-emerald-100 text-emerald-700",line: "bg-emerald-200",icon: "🏆" },
};

const STATUS_CONFIG = {
  completed:   { ring: "ring-2 ring-emerald-400", nodeBg: "bg-emerald-500", textColor: "text-white",      label: "Completed",   labelBg: "bg-emerald-100 text-emerald-700", icon: "✓" },
  "in-progress":{ ring: "ring-2 ring-violet-500 ring-offset-2 animate-pulse", nodeBg: "bg-violet-600", textColor: "text-white", label: "In Progress", labelBg: "bg-violet-100 text-violet-700",  icon: "▶" },
  unlocked:    { ring: "ring-2 ring-slate-300",   nodeBg: "bg-white border-2 border-slate-300", textColor: "text-slate-600", label: "Ready",       labelBg: "bg-slate-100 text-slate-600",    icon: "○" },
  locked:      { ring: "",                         nodeBg: "bg-slate-200",  textColor: "text-slate-400",   label: "Locked",      labelBg: "bg-slate-100 text-slate-400",    icon: "🔒" },
};

const LEVEL_WHY = {
  Basic:        "This path starts at Foundations because your quiz results show you're building from scratch. Every stage is unlocked sequentially as you complete prerequisites.",
  Intermediate: "This path starts at Core because your assessment shows strong fundamentals. Foundations are auto-marked complete — you're already past that.",
  Skilled:      "This path starts at Advanced because your high quiz score shows existing expertise. Foundations and Core are auto-marked complete — you're ready to specialize.",
};

export default function LearningPathView({ learner }) {
  const goal = learner?.goal || "fullstack-dev";
  const level = learner?.level || "Basic";
  const goalLabel = GOALS.find((g) => g.id === goal)?.label || "Full-Stack Developer";

  const rawNodes = getSkillTree(goal);
  const seeded = seedStatuses(rawNodes, level);

  const [nodes, setNodes] = useState(seeded);
  const [selected, setSelected] = useState(null);  // node id
  const [toast, setToast] = useState(null);         // { message }
  const [whyOpen, setWhyOpen] = useState(false);
  const toastTimer = useRef(null);

  // Re-seed when goal/level changes
  useEffect(() => {
    const fresh = getSkillTree(goal);
    setNodes(seedStatuses(fresh, level));
    setSelected(null);
  }, [goal, level]);

  const showToast = (msg) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast(msg);
    toastTimer.current = setTimeout(() => setToast(null), 3500);
  };

  // ── State mutation helpers ───────────────────────────────────────────────
  const markStatus = (nodeId, newStatus) => {
    setNodes((prev) => {
      let updated = prev.map((n) => n.id === nodeId ? { ...n, status: newStatus } : n);

      // If marking complete: check if any locked node can now be unlocked
      if (newStatus === "completed") {
        const completedIds = new Set(updated.filter((n) => n.status === "completed").map((n) => n.id));
        const newlyUnlocked = [];
        updated = updated.map((n) => {
          if (n.status === "locked" && n.prerequisites.every((pid) => completedIds.has(pid))) {
            newlyUnlocked.push(n.title);
            return { ...n, status: "unlocked" };
          }
          return n;
        });
        if (newlyUnlocked.length > 0) {
          showToast(`🎉 Unlocked: ${newlyUnlocked.join(", ")}`);
        }
      }
      return updated;
    });
  };

  // ── Derived data ─────────────────────────────────────────────────────────
  const selectedNode = nodes.find((n) => n.id === selected);

  const totalNodes = nodes.length;
  const completedCount = nodes.filter((n) => n.status === "completed").length;
  const overallPct = totalNodes > 0 ? Math.round((completedCount / totalNodes) * 100) : 0;

  const currentStage = (() => {
    const ip = nodes.find((n) => n.status === "in-progress");
    if (ip) return ip.stage;
    const ul = nodes.find((n) => n.status === "unlocked");
    if (ul) return ul.stage;
    return STAGES[0];
  })();

  const stageStats = STAGES.map((stage) => {
    const stageNodes = nodes.filter((n) => n.stage === stage);
    const done = stageNodes.filter((n) => n.status === "completed").length;
    return { stage, total: stageNodes.length, done, pct: stageNodes.length > 0 ? Math.round((done / stageNodes.length) * 100) : 0 };
  }).filter((s) => s.total > 0);

  const levelBadge = { Basic: "bg-rose-100 text-rose-700", Intermediate: "bg-amber-100 text-amber-700", Skilled: "bg-emerald-100 text-emerald-700" };

  return (
    <div className="max-w-6xl mx-auto relative">
      {/* ── Toast ── */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl text-sm font-semibold flex items-center gap-2 animate-bounce">
          {toast}
        </div>
      )}

      {/* ── Why this path modal ── */}
      {whyOpen && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setWhyOpen(false)}>
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xl">🤖</span>
              <h3 className="font-bold text-slate-800">Why this path?</h3>
              <button onClick={() => setWhyOpen(false)} className="ml-auto text-slate-400 hover:text-slate-600 text-xl">×</button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">{LEVEL_WHY[level] || LEVEL_WHY.Basic}</p>
            <div className="bg-violet-50 border border-violet-100 rounded-xl p-4">
              <p className="text-xs font-semibold text-violet-700 mb-1">Your profile</p>
              <p className="text-xs text-slate-600">Goal: <span className="font-semibold">{goalLabel}</span></p>
              <p className="text-xs text-slate-600">Assessed level: <span className="font-semibold">{level}</span></p>
              <p className="text-xs text-slate-600">Quiz score: <span className="font-semibold">{learner?.score ?? "—"}/10</span></p>
            </div>
          </div>
        </div>
      )}

      {/* ── Header ── */}
      <div className="mb-6">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-2xl font-bold text-slate-800">Learning Path</h1>
          <span className={`text-xs font-bold px-3 py-1 rounded-full ${levelBadge[level] || "bg-slate-100 text-slate-600"}`}>{level}</span>
          <button
            onClick={() => setWhyOpen(true)}
            className="flex items-center gap-1 text-xs text-violet-600 bg-violet-50 border border-violet-200 px-3 py-1 rounded-full hover:bg-violet-100 transition-colors"
          >
            <span>ℹ</span> Why this path?
          </button>
        </div>
        <p className="text-slate-500 text-sm mt-1">
          <span className="font-semibold text-violet-600">{goalLabel}</span> · {totalNodes} skills · currently in <span className="font-semibold">{currentStage}</span>
        </p>
      </div>

      {/* ── Summary bar ── */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5 mb-6">
        <div className="flex items-center justify-between mb-3 flex-wrap gap-3">
          <div>
            <p className="text-xs text-slate-400 font-semibold uppercase tracking-wide">Overall Progress</p>
            <p className="text-3xl font-bold text-slate-800">{overallPct}%</p>
          </div>
          <div className="flex gap-4 flex-wrap">
            {stageStats.map((s) => {
              const sc = STAGE_COLORS[s.stage];
              return (
                <div key={s.stage} className="text-center">
                  <p className="text-xs text-slate-400 mb-1">{sc.icon} {s.stage}</p>
                  <div className="w-24 bg-slate-100 rounded-full h-2">
                    <div className={`${sc.bg} h-2 rounded-full transition-all`} style={{ width: `${s.pct}%` }} />
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">{s.done}/{s.total}</p>
                </div>
              );
            })}
          </div>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-violet-500 to-emerald-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${Math.max(overallPct, 2)}%` }}
          />
        </div>
      </div>

      <div className={`flex gap-6 ${selected ? "flex-col lg:flex-row" : ""}`}>
        {/* ── Skill tree ── */}
        <div className={`flex-1 min-w-0`}>
          {STAGES.map((stage) => {
            const stageNodes = nodes.filter((n) => n.stage === stage);
            if (stageNodes.length === 0) return null;
            const sc = STAGE_COLORS[stage];
            const ss = stageStats.find((s) => s.stage === stage);
            const allDone = ss?.pct === 100;
            return (
              <div key={stage} className="mb-8">
                {/* Stage header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-9 h-9 rounded-xl ${sc.bg} flex items-center justify-center text-white font-bold text-sm shadow`}>
                    {sc.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h2 className="font-bold text-slate-800">{stage}</h2>
                      {allDone && <span className="text-xs bg-emerald-100 text-emerald-700 font-semibold px-2 py-0.5 rounded-full">✓ Complete</span>}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className="w-32 bg-slate-100 rounded-full h-1.5">
                        <div className={`${sc.bg} h-1.5 rounded-full transition-all`} style={{ width: `${ss?.pct || 0}%` }} />
                      </div>
                      <span className="text-xs text-slate-400">{ss?.done}/{ss?.total} done</span>
                    </div>
                  </div>
                </div>

                {/* Nodes */}
                <div className="relative pl-5">
                  {/* Vertical connector line */}
                  <div className={`absolute left-0 top-4 bottom-4 w-0.5 ${sc.line}`} />

                  <div className="space-y-3">
                    {stageNodes.map((node, idx) => {
                      const st = STATUS_CONFIG[node.status];
                      const isSelected = selected === node.id;
                      const isLocked = node.status === "locked";
                      return (
                        <div key={node.id} className="relative flex items-start gap-3">
                          {/* Connector dot */}
                          <div className={`w-3 h-3 rounded-full border-2 shrink-0 mt-4 -ml-1.5 z-10 ${
                            node.status === "completed" ? "bg-emerald-500 border-emerald-500"
                            : node.status === "in-progress" ? "bg-violet-500 border-violet-500"
                            : node.status === "unlocked" ? "bg-white border-slate-400"
                            : "bg-slate-200 border-slate-300"
                          }`} />

                          {/* Node card */}
                          <button
                            disabled={isLocked}
                            onClick={() => setSelected(isSelected ? null : node.id)}
                            className={`flex-1 text-left p-4 rounded-2xl border-2 transition-all duration-200 ${
                              isLocked
                                ? "border-slate-100 bg-slate-50 cursor-not-allowed opacity-60"
                                : isSelected
                                  ? `border-violet-400 bg-violet-50 shadow-md`
                                  : node.status === "completed"
                                    ? "border-emerald-200 bg-emerald-50 hover:shadow-sm"
                                    : node.status === "in-progress"
                                      ? "border-violet-300 bg-violet-50 shadow-sm hover:shadow-md"
                                      : "border-slate-200 bg-white hover:border-violet-300 hover:shadow-sm"
                            }`}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="flex items-start gap-3 flex-1 min-w-0">
                                {/* Status icon */}
                                <div className={`w-8 h-8 rounded-xl ${st.nodeBg} flex items-center justify-center text-xs font-bold shrink-0 shadow-sm`}>
                                  <span className={st.textColor}>{st.icon}</span>
                                </div>
                                <div className="min-w-0">
                                  <p className={`font-semibold text-sm leading-snug ${isLocked ? "text-slate-400" : "text-slate-800"}`}>
                                    {node.title}
                                  </p>
                                  <p className={`text-xs mt-0.5 ${isLocked ? "text-slate-300" : "text-slate-400"}`}>
                                    ⏱ {node.estimatedTime}
                                    {node.prerequisites.length > 0 && !isLocked && (
                                      <span className="ml-2 text-slate-300">· {node.prerequisites.length} prereq{node.prerequisites.length > 1 ? "s" : ""}</span>
                                    )}
                                  </p>
                                </div>
                              </div>
                              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${st.labelBg}`}>
                                {st.label}
                              </span>
                            </div>

                            {/* Prerequisite chips if locked */}
                            {isLocked && node.prerequisites.length > 0 && (
                              <div className="mt-2 flex flex-wrap gap-1">
                                {node.prerequisites.map((pid) => {
                                  const pre = nodes.find((n) => n.id === pid);
                                  return pre ? (
                                    <span key={pid} className="text-xs bg-slate-100 text-slate-400 px-2 py-0.5 rounded-full">
                                      Requires: {pre.title}
                                    </span>
                                  ) : null;
                                })}
                              </div>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Detail panel ── */}
        {selectedNode && (
          <div className="w-full lg:w-96 shrink-0">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 sticky top-4 overflow-hidden">
              {/* Panel header */}
              <div className={`p-5 ${STAGE_COLORS[selectedNode.stage].bg} text-white`}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide opacity-80 mb-1">{selectedNode.stage}</p>
                    <h3 className="font-bold text-lg leading-snug">{selectedNode.title}</h3>
                  </div>
                  <button onClick={() => setSelected(null)} className="text-white/70 hover:text-white text-xl leading-none mt-0.5">×</button>
                </div>
                <div className="flex items-center gap-3 mt-3">
                  <span className="bg-white/20 text-white text-xs font-medium px-2.5 py-1 rounded-full">⏱ {selectedNode.estimatedTime}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${STATUS_CONFIG[selectedNode.status].labelBg}`}>
                    {STATUS_CONFIG[selectedNode.status].label}
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-5">
                {/* Description */}
                <p className="text-sm text-slate-600 leading-relaxed">{selectedNode.description}</p>

                {/* Prerequisites */}
                {selectedNode.prerequisites.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Prerequisites</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedNode.prerequisites.map((pid) => {
                        const pre = nodes.find((n) => n.id === pid);
                        const isDone = pre?.status === "completed";
                        return pre ? (
                          <span key={pid} className={`text-xs font-medium px-2.5 py-1 rounded-full ${isDone ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"}`}>
                            {isDone ? "✓ " : ""}{pre.title}
                          </span>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}

                {/* Resources */}
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Resources</p>
                  <ul className="space-y-2">
                    {selectedNode.resources.map((r, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-600">
                        <span className="text-violet-400 mt-0.5 shrink-0">→</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action buttons */}
                <div className="space-y-2 pt-2">
                  {selectedNode.status === "unlocked" && (
                    <button
                      onClick={() => markStatus(selectedNode.id, "in-progress")}
                      className="w-full py-3 bg-violet-600 hover:bg-violet-700 text-white font-semibold rounded-xl text-sm transition-colors"
                    >
                      ▶ Mark as In Progress
                    </button>
                  )}
                  {selectedNode.status === "in-progress" && (
                    <button
                      onClick={() => markStatus(selectedNode.id, "completed")}
                      className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-sm transition-colors"
                    >
                      ✓ Mark as Complete
                    </button>
                  )}
                  {selectedNode.status === "completed" && (
                    <div className="w-full py-3 bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold rounded-xl text-sm text-center">
                      ✓ Completed
                    </div>
                  )}
                  {selectedNode.status === "locked" && (
                    <div className="w-full py-3 bg-slate-50 border border-slate-200 text-slate-400 font-medium rounded-xl text-sm text-center">
                      🔒 Complete prerequisites to unlock
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
