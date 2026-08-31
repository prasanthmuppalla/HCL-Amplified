import { useState } from "react";
import Sidebar from "./components/Sidebar";
import ChatView from "./components/ChatView";
import ProfileView from "./components/ProfileView";
import RecommendationsView from "./components/RecommendationsView";
import LearningPathView from "./components/LearningPathView";
import DashboardView from "./components/DashboardView";
import GoalForm from "./components/GoalForm";
import SkillTest from "./components/SkillTest";
import TestResult from "./components/TestResult";

// Onboarding steps: goal-form → skill-test → test-result → app
const ONBOARDING = { GOAL_FORM: "goal-form", SKILL_TEST: "skill-test", TEST_RESULT: "test-result" };

export default function App() {
  const [onboardingStep, setOnboardingStep] = useState(ONBOARDING.GOAL_FORM);
  const [goalData, setGoalData] = useState(null);       // { goal, selfRatings }
  const [testData, setTestData] = useState(null);       // { score, answers, total }
  const [learner, setLearner] = useState(null);         // { goal, level, score, selfRatings }
  const [active, setActive] = useState("recommendations");

  // ── Onboarding handlers ──────────────────────────────────────────────────
  const handleGoalSubmit = (data) => {
    setGoalData(data);
    setOnboardingStep(ONBOARDING.SKILL_TEST);
  };

  const handleTestComplete = (data) => {
    setTestData(data);
    setOnboardingStep(ONBOARDING.TEST_RESULT);
  };

  const handleResultContinue = (learnerProfile) => {
    setLearner(learnerProfile);
    setOnboardingStep(null); // enter main app
  };

  // ── Onboarding screens ───────────────────────────────────────────────────
  if (onboardingStep === ONBOARDING.GOAL_FORM) {
    return <GoalForm onSubmit={handleGoalSubmit} />;
  }
  if (onboardingStep === ONBOARDING.SKILL_TEST) {
    return (
      <SkillTest
        goal={goalData.goal}
        selfRatings={goalData.selfRatings}
        onComplete={handleTestComplete}
      />
    );
  }
  if (onboardingStep === ONBOARDING.TEST_RESULT) {
    return (
      <TestResult
        goal={goalData.goal}
        score={testData.score}
        answers={testData.answers}
        total={testData.total}
        selfRatings={goalData.selfRatings}
        onContinue={handleResultContinue}
      />
    );
  }

  // ── Main app ─────────────────────────────────────────────────────────────
  const viewProps = { learner };

  const views = {
    chat: <ChatView learner={learner} />,
    profile: <ProfileView learner={learner} />,
    recommendations: <RecommendationsView learner={learner} />,
    path: <LearningPathView learner={learner} />,
    dashboard: <DashboardView learner={learner} />,
  };

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans">
      <Sidebar active={active} setActive={setActive} learner={learner} />
      <main className="flex-1 p-8 overflow-y-auto">
        {views[active]}
      </main>
    </div>
  );
}
