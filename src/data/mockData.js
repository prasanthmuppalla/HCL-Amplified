export const learnerProfile = {
  name: "Alex Chen",
  avatar: "AC",
  email: "alex.chen@email.com",
  level: "Intermediate",
  interests: ["Machine Learning", "Python", "Data Visualization", "Statistics", "Deep Learning"],
  completedCourses: ["Python Basics", "SQL Fundamentals", "Intro to Statistics", "Excel for Data Analysis"],
  objectives: "I want to transition into a full-time data scientist role within 6 months. I have a background in business analytics and want to strengthen my ML and programming skills.",
  joinDate: "January 2026",
};

export const chatHistory = [
  {
    id: 1,
    role: "user",
    message: "I want to become a data scientist in 6 months. Where do I start?",
    time: "10:02 AM",
  },
  {
    id: 2,
    role: "assistant",
    message:
      "Great goal! Based on your business analytics background, you already have a solid foundation. Here's what I recommend: Start with Python for Data Science, then move into core ML concepts with scikit-learn. I've built a personalized 6-month roadmap for you — check the Learning Path tab to see your milestones. Want me to adjust the pacing?",
    time: "10:02 AM",
  },
  {
    id: 3,
    role: "user",
    message: "Can you focus more on deep learning and less on traditional ML?",
    time: "10:05 AM",
  },
  {
    id: 4,
    role: "assistant",
    message:
      "Absolutely! I've updated your path to emphasize deep learning. I've added PyTorch Fundamentals and a Computer Vision project after your ML basics. Traditional ML is still included as a prerequisite — it'll make the deep learning concepts much easier to grasp. Your updated path is now live in the Learning Path tab.",
    time: "10:05 AM",
  },
];

export const recommendations = [
  {
    id: 1,
    title: "Python for Data Science & Machine Learning Bootcamp",
    provider: "Udemy",
    duration: "25 hours",
    difficulty: "Beginner",
    tags: ["Python", "Pandas", "NumPy", "Matplotlib"],
    rating: 4.8,
    students: "180K",
    match: 98,
    reason: "Matches your Python interest and fills your NumPy/Pandas skill gap identified from your profile.",
  },
  {
    id: 2,
    title: "Machine Learning Specialization",
    provider: "Coursera (DeepLearning.AI)",
    duration: "3 months",
    difficulty: "Intermediate",
    tags: ["ML", "Supervised Learning", "Neural Networks"],
    rating: 4.9,
    students: "450K",
    match: 95,
    reason: "Directly aligned with your goal of becoming a data scientist. Andrew Ng's course is the industry gold standard.",
  },
  {
    id: 3,
    title: "Deep Learning with PyTorch",
    provider: "fast.ai",
    duration: "40 hours",
    difficulty: "Intermediate",
    tags: ["PyTorch", "Deep Learning", "CNN"],
    rating: 4.7,
    students: "92K",
    match: 91,
    reason: "You specifically asked to focus on deep learning. This practical-first approach matches your learning style.",
  },
  {
    id: 4,
    title: "Tableau for Data Visualization",
    provider: "Pluralsight",
    duration: "12 hours",
    difficulty: "Beginner",
    tags: ["Tableau", "Data Visualization", "Dashboards"],
    rating: 4.6,
    students: "55K",
    match: 87,
    reason: "Data Visualization is one of your top interests, and Tableau is the most in-demand tool in your target job listings.",
  },
  {
    id: 5,
    title: "Statistics for Data Science",
    provider: "edX (MIT)",
    duration: "16 weeks",
    difficulty: "Intermediate",
    tags: ["Statistics", "Probability", "Inference"],
    rating: 4.8,
    students: "120K",
    match: 85,
    reason: "Bridges your existing statistics knowledge to data science applications. Identified as a gap from your completed courses.",
  },
  {
    id: 6,
    title: "Kaggle Competitions — Getting Started",
    provider: "Kaggle",
    duration: "Self-paced",
    difficulty: "Intermediate",
    tags: ["Projects", "Competition", "Real Data"],
    rating: 4.9,
    students: "300K",
    match: 82,
    reason: "Hands-on project experience is critical for your portfolio. Kaggle competitions are highly valued by hiring managers.",
  },
];

export const learningPath = [
  {
    id: 1,
    phase: "Foundations",
    status: "completed",
    duration: "Month 1",
    progress: 100,
    milestones: [
      { id: "m1", title: "Python for Data Science Bootcamp", status: "completed", hours: 25 },
      { id: "m2", title: "SQL Advanced Queries", status: "completed", hours: 10 },
      { id: "m3", title: "Git & Version Control", status: "completed", hours: 5 },
    ],
  },
  {
    id: 2,
    phase: "Core ML Skills",
    status: "in-progress",
    duration: "Month 2–3",
    progress: 60,
    milestones: [
      { id: "m4", title: "Machine Learning Specialization (Part 1)", status: "completed", hours: 30 },
      { id: "m5", title: "Scikit-learn Projects", status: "in-progress", hours: 20 },
      { id: "m6", title: "Statistics for Data Science", status: "locked", hours: 16 },
    ],
  },
  {
    id: 3,
    phase: "Deep Learning",
    status: "locked",
    duration: "Month 3–4",
    progress: 0,
    milestones: [
      { id: "m7", title: "Deep Learning with PyTorch", status: "locked", hours: 40 },
      { id: "m8", title: "Computer Vision Project", status: "locked", hours: 20 },
      { id: "m9", title: "NLP Fundamentals", status: "locked", hours: 15 },
    ],
  },
  {
    id: 4,
    phase: "Specialization & Portfolio",
    status: "locked",
    duration: "Month 5",
    progress: 0,
    milestones: [
      { id: "m10", title: "Tableau / Power BI Dashboards", status: "locked", hours: 12 },
      { id: "m11", title: "Kaggle Competition", status: "locked", hours: 30 },
      { id: "m12", title: "GitHub Portfolio Build", status: "locked", hours: 10 },
    ],
  },
  {
    id: 5,
    phase: "Capstone & Job Prep",
    status: "locked",
    duration: "Month 6",
    progress: 0,
    milestones: [
      { id: "m13", title: "End-to-End ML Capstone Project", status: "locked", hours: 40 },
      { id: "m14", title: "Data Science Interview Prep", status: "locked", hours: 15 },
      { id: "m15", title: "Portfolio Review & LinkedIn Optimization", status: "locked", hours: 5 },
    ],
  },
];

export const dashboardStats = {
  overallProgress: 34,
  streak: 12,
  hoursThisWeek: 8.5,
  coursesCompleted: 4,
  totalCourses: 15,
  nextAction: {
    title: "Continue: Scikit-learn Projects",
    subtitle: "You're 60% through — estimated 8 hours remaining",
    type: "in-progress",
  },
  skills: [
    { name: "Python", level: 75 },
    { name: "Statistics", level: 60 },
    { name: "ML Theory", level: 45 },
    { name: "Deep Learning", level: 20 },
    { name: "Data Viz", level: 65 },
    { name: "SQL", level: 80 },
  ],
  weeklyActivity: [3, 5, 2, 7, 4, 8, 6],
  tasks: [
    { id: 1, title: "Complete Module 4: Logistic Regression", done: false },
    { id: 2, title: "Submit Scikit-learn mini-project", done: false },
    { id: 3, title: "Watch: Neural Network Intuition (1h)", done: true },
    { id: 4, title: "Read: Bias-Variance Tradeoff article", done: true },
    { id: 5, title: "Practice: 5 LeetCode data problems", done: false },
  ],
};

export const explainQA = [
  {
    q: "Why is this course prioritized over others?",
    a: "This course has the highest overlap with your stated goals (data science in 6 months) and your current skill gaps. It also has the highest completion rate among learners with similar profiles.",
  },
  {
    q: "Is this suitable for my current level?",
    a: "Yes — based on your completed courses and self-assessed Intermediate level, this course's prerequisites are fully met. The difficulty curve matches your learning pace from past activity.",
  },
];
