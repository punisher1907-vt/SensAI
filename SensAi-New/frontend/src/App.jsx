import { Routes, Route } from "react-router-dom";

import AppLayout from "./features/dashboard/components/AppLayout";
import Dashboard from "./features/dashboard/pages/Dashboard";

// Auth
import Login from "./features/auth/Login";
import Register from "./features/auth/register";
import ProtectedRoute from "./features/auth/ProtectedRoute";
import LandingPage from "./pages/LandingPage";

// Resume Analyzer
import ResumeAnalyzer from "./features/resumeAnalyzer/ResumeAnalyzer";
import ResumeResult from "./features/resumeAnalyzer/ResumeResult";
import DomainSelection from "./features/resumeAnalyzer/DomainSelection";

// Interview Prep
import InterviewSetup from "./features/interview_prep/pages/InterviewSetup";
import InterviewQuiz from "./features/interview_prep/pages/InterviewQuiz";
import InterviewResult from "./features/interview_prep/pages/InterviewResult";

// Roadmaps
import RoadmapDomains from "./features/roadmap/pages/RoadmapDomains";
import Roadmapview from "./features/roadmap/pages/Roadmapview";

// Market Insights
import MarketInsights from "./features/marketinsights/MarketInsights";

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected routes */}
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Resume Analyzer */}
        <Route path="/domains" element={<DomainSelection />} />
        <Route path="/resume-analyzer" element={<ResumeAnalyzer />} />
        <Route path="/result" element={<ResumeResult />} />

        {/* Interview Prep */}
        <Route path="/interview" element={<InterviewSetup />} />
        <Route path="/interview/quiz" element={<InterviewQuiz />} />
        <Route path="/interview/result" element={<InterviewResult />} />

        {/* Roadmaps */}
        <Route path="/roadmaps" element={<RoadmapDomains />} />
        <Route path="/roadmaps/:domain" element={<Roadmapview />} />

        {/* Market Insights */}
        <Route path="/market-insights" element={<MarketInsights />} />
      </Route>
    </Routes>
  );
}

export default App;
