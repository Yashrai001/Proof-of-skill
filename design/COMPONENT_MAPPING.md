# Component Mapping (`design/COMPONENT_MAPPING.md`)

| # | Screen | Stitch Reference | React Page (`frontend/src/pages/`) | Layout | Shared Components | Screen-Specific Components |
|---|---|---|---|---|---|---|
| 1 | Landing Page | `design/landing-page/code.html` | `LandingPage.jsx` | Public Header | `Button`, `Card` | Hero, FeatureGrid |
| 2 | Authentication | `design/authentication/code.html` | `AuthPage.jsx` | `AuthLayout` | `Button`, `Input`, `ErrorState` | AuthTabs |
| 3 | Dashboard | `design/dashboard/code.html` | `DashboardPage.jsx` | `MainLayout` | `PageHeader`, `Card`, `StatusBadge`, `EmptyState` | ReadinessSummary, QuickActions |
| 4 | Resume Analysis | `design/resume-analysis/code.html` | `ResumeAnalysisPage.jsx` | `MainLayout` | `PageHeader`, `Card`, `Button`, `StatusBadge`, `Loader` | ResumeDropzone, ParsedSections |
| 5 | Skill Graph | `design/skill-graph/code.html` | `SkillGraphPage.jsx` | `MainLayout` | `PageHeader`, `Card`, `StatusBadge`, `Button` | ReactFlowCanvas, NodeInspector |
| 6 | Job Analyzer | `design/job-analyzer/code.html` | `JobAnalyzerPage.jsx` | `MainLayout` | `PageHeader`, `Card`, `Button`, `StatusBadge` | JDInputPanel, SkillGapList |
| 7 | AI Interview | `design/ai-interview/code.html` | `InterviewPage.jsx` | `MainLayout` | `PageHeader`, `Card`, `Button`, `Loader`, `Modal` | WebcamPreview, AudioRecorder, TranscriptFeed |
| 8 | Coding Arena | `design/coding-arena/code.html` | `CodingArenaPage.jsx` | `MainLayout` | `PageHeader`, `Button`, `Dropdown`, `Loader` | MonacoEditorPane, TestResultsPanel |
| 9 | Code Defense | `design/code-defense/code.html` | `CodeDefensePage.jsx` | `MainLayout` | `PageHeader`, `Card`, `Button`, `Loader` | CodeSnapshotViewer, DefenseChat |
| 10 | Assessment Reports | `design/assessment-reports/code.html` | `AssessmentReportsPage.jsx` | `MainLayout` | `PageHeader`, `Card`, `StatusBadge`, `EmptyState` | RubricBreakdown, EvidenceList |
| 11 | Resume Studio | `design/resume-studio/code.html` | `ResumeStudioPage.jsx` | `MainLayout` | `PageHeader`, `Card`, `Button`, `Modal` | DiffEditorPane, SuggestionCard |
| 12 | Profile Settings | `design/profile-settings/code.html` | `ProfileSettingsPage.jsx` | `MainLayout` | `PageHeader`, `Card`, `Input`, `Dropdown`, `Button` | PasswordForm |

