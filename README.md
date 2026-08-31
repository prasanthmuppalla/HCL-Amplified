# HCL-Amplified
AI-Powered Personalized Learning Path Recommender
Inspired by roadmap.sh career paths

---

## Project Overview

A front-end-only hackathon demo built with React + Tailwind CSS.
Users go through a 3-step onboarding (goal selection, skill self-rating, mandatory MCQ assessment).
All content (courses, paths, skill scores) is driven by the assessed level, not dummy data.
Skill bars everywhere show ASSESSMENT-DERIVED scores — not self-ratings.

---

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3
- PostCSS + Autoprefixer

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start the dev server
```bash
npm run dev
```

### 3. Build for production
```bash
npm run build
```

---

## Project Structure

```
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx
    ├── index.css
    ├── App.jsx                     # Onboarding flow + main app routing
    ├── data/
    │   └── goalData.js             # All goal data (10 goals × 3 levels × skills/questions/courses)
    └── components/
        ├── GoalForm.jsx            # Step 1+2: Goal picker (roadmap.sh-style) + skill self-rating
        ├── SkillTest.jsx           # Step 3: Mandatory 10-question MCQ (2 questions per skill)
        ├── TestResult.jsx          # Score, level, per-skill assessment breakdown, answer review
        ├── Sidebar.jsx             # Navigation + learner goal/level badge
        ├── RecommendationsView.jsx # Goal + level specific courses (6 per tier)
        ├── LearningPathView.jsx    # Goal + level specific roadmap phases
        ├── DashboardView.jsx       # Assessment-based skill bars, tasks, activity
        ├── ProfileView.jsx         # Assessment score + per-skill breakdown
        ├── ChatView.jsx            # Chat with goal/level-aware context
        └── ExplainModal.jsx        # Why this? explanation modal
```

---

## Supported Goals (from roadmap.sh)

### Role-Based Paths
- Frontend Developer         — HTML/CSS, JavaScript, React, Web Performance, Accessibility
- Backend Developer          — Node.js/Python, REST/GraphQL, Databases, Auth/Security, System Design
- Full-Stack Developer       — HTML/CSS, JS/TS, React+Node, Databases/APIs, DevOps/Deployment
- DevOps / SRE Engineer      — Linux/Shell, Docker/K8s, CI/CD, Cloud Platforms, Monitoring/IaC
- AI & Data Scientist        — Python, Statistics, Machine Learning, SQL, Data Visualization

### Specialization Tracks
- AI / ML Engineer           — Deep Learning, PyTorch, NLP/LLMs, MLOps, Math/Probability
- Android Developer          — Kotlin, Android SDK, Jetpack Compose, Networking, Architecture
- iOS Developer              — Swift, UIKit/SwiftUI, Xcode/Instruments, Networking, App Architecture
- Cybersecurity Engineer     — Networking, Linux/CLI, Cryptography, Pen Testing, Threat Intel
- Cloud Architect            — AWS/GCP/Azure, Networking/VPC, IaC/Terraform, K8s, Security

---

## User Flow (Step by Step)

### Step 1 — Goal Selection (GoalForm.jsx, screen 1)
- Dark-themed roadmap.sh-inspired UI with two category sections: Role-Based Paths and Specialization Tracks
- 10 goal cards in a responsive grid, each showing icon, label, description, and skill tags
- Selecting a card highlights it with the goal's color
- Progress indicator shows current step (Pick goal / Rate skills / Take test)

### Step 2 — Skill Self-Rating (GoalForm.jsx, screen 2)
- After selecting a goal, user rates themselves 1-5 on each of the 5 required skills
- 1 = Novice, 5 = Expert; descriptive label shown for each selection
- All 5 skills must be rated before proceeding
- Self-ratings are stored for comparison but do NOT determine course recommendations

### Step 3 — Skill Assessment Test (SkillTest.jsx)
- 10 goal-specific MCQ questions — 2 questions per skill (5 skills × 2 = 10)
- Each question is tagged with its skill in goalData.js
- All questions must be answered — submit button is disabled until complete
- Progress bar and answered/total counter

### Step 4 — Test Results (TestResult.jsx)
- Score determines level: Basic (0-4) / Intermediate (5-7) / Skilled (8-10)
- Visual level gauge shows where user lands across the three zones
- Per-skill breakdown: each skill scored 0/50/100% based on the 2 questions mapped to it
  - 0 correct = Gap (red), 1 correct = Partial (amber), 2 correct = Mastered (green)
- Self-rating shown alongside assessed score for comparison
- Full question review with correct answers
- learner object passed forward: { goal, level, score, selfRatings, skillScores }

### Step 5 — Recommendations (RecommendationsView.jsx)
- 6 courses loaded from GOAL_COURSES[goal][level]
- Every course has a goal-specific, level-specific reason explaining the recommendation
- Sort by relevance/difficulty/duration (functional sort)
- Why this? opens ExplainModal with match factor bars and Q&A

### Step 6 — Learning Path (LearningPathView.jsx)
- 4-phase roadmap loaded from PATHS[goal][level]
- Click to expand milestones with status, hours, and locked/in-progress/completed states

### Step 7 — Dashboard (DashboardView.jsx)
- Skill bars use skillScores from assessment (0/50/100%) — NOT self-ratings
- Color-coded: red = gap, amber = partial, green = mastered
- Tasks and next action card are goal-specific

### Step 8 — Profile (ProfileView.jsx)
- Shows goal, assessed level, and score
- Per-skill breakdown from assessment with self-rating comparison
- Required skills shown as tags

### Step 9 — Chat (ChatView.jsx)
- Pre-filled conversation references real goal and assessed level
- Canned reply references goal and level

---

## Data Architecture (goalData.js)

- GOAL_CATEGORIES — 2 categories grouping 10 goals
- GOALS — 10 goals each with id, label, icon, color, description
- GOAL_SKILLS — 5 skills per goal
- GOAL_QUESTIONS — 10 MCQ per goal, each tagged with skill (2 per skill)
- LEVEL_THRESHOLDS — Basic/Intermediate/Skilled with score ranges
- getLevel(score) — returns level object for a score
- computeSkillScores(goal, answers) — computes per-skill % from correct answers
- GOAL_COURSES — 6 courses per goal per level = 180 total course entries
- PATHS (in LearningPathView) — 4-phase roadmap per goal per level = 120 phase definitions

---

## What Is Intentionally Not Implemented

- No backend or API calls
- No real AI/ML logic
- No data persistence (refresh resets to onboarding)
- No authentication
- Chat replies are canned responses

---

## Next Steps

- [ ] Connect to an LLM API for real goal parsing and adaptive responses
- [ ] Replace MCQ with adaptive AI-scored assessment
- [ ] Add remaining roadmap.sh goals (React, Angular, Python, Java, Go, Rust, etc.)
- [ ] Persist learner profile and progress to a database
- [ ] Real-time progress tracking per course
- [ ] Add user authentication
