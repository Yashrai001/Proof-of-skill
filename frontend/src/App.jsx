import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import ProfileSettingsPage from './pages/ProfileSettingsPage';
import ResumeAnalysisPage from './pages/ResumeAnalysisPage';
import JobAnalyzerPage from './pages/JobAnalyzerPage';
import SkillGraphPage from './pages/SkillGraphPage';
import InterviewPage from './pages/InterviewPage';
import CodingArenaPage from './pages/CodingArenaPage';
import CodeDefensePage from './pages/CodeDefensePage';
import AssessmentReportsPage from './pages/AssessmentReportsPage';
import ResumeStudioPage from './pages/ResumeStudioPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<AuthPage />} />
          <Route path="/register" element={<AuthPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <ProfileSettingsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resumes"
            element={
              <ProtectedRoute>
                <ResumeAnalysisPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/job-analyzer"
            element={
              <ProtectedRoute>
                <JobAnalyzerPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/skill-graph"
            element={
              <ProtectedRoute>
                <SkillGraphPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/interview"
            element={
              <ProtectedRoute>
                <InterviewPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/arena"
            element={
              <ProtectedRoute>
                <CodingArenaPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/code-defense/:submissionId"
            element={
              <ProtectedRoute>
                <CodeDefensePage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <ProtectedRoute>
                <AssessmentReportsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/resume-studio"
            element={
              <ProtectedRoute>
                <ResumeStudioPage />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
