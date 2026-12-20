import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ProfileSettingsPage from './pages/ProfileSettingsPage';
import ResumeAnalysisPage from './pages/ResumeAnalysisPage';
import JobAnalyzerPage from './pages/JobAnalyzerPage';
import SkillGraphPage from './pages/SkillGraphPage';
import InterviewPage from './pages/InterviewPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/register" element={<AuthPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/settings" element={<ProfileSettingsPage />} />
        <Route path="/resumes" element={<ResumeAnalysisPage />} />
        <Route path="/job-analyzer" element={<JobAnalyzerPage />} />
        <Route path="/skill-graph" element={<SkillGraphPage />} />
        <Route path="/interview" element={<InterviewPage />} />
      </Routes>
    </BrowserRouter>
  );
}
