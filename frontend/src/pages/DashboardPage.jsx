import { useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import StatusBadge from '../components/common/StatusBadge';
import Modal from '../components/common/Modal';
import {
  DASHBOARD_USER,
  KPI_STATS,
  SKILL_DISTRIBUTION,
  RECENT_ACTIVITIES,
  RECENT_ASSESSMENTS,
  RECOMMENDED_ACTIVITIES,
} from '../data/dashboardMockData';

export default function DashboardPage() {
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [notice, setNotice] = useState('');

  const handlePlaceholderAction = (label) => {
    setNotice(
      `"${label}" is not yet connected. This page and its backend API will be implemented in an upcoming step.`
    );
  };

  return (
    <MainLayout userEmail={DASHBOARD_USER.email}>
      <div className="flex flex-col gap-6">
        {notice && (
          <div className="flex items-center justify-between gap-4 p-3 rounded-lg bg-[#EEF2FF] border border-[#4F46E5]/30 text-[13px] text-[#312E81]">
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice('')}
              aria-label="Dismiss notice"
              className="text-[#312E81] hover:opacity-70 cursor-pointer font-medium"
            >
              &times;
            </button>
          </div>
        )}

        {/* Welcome Header */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
                Good morning, {DASHBOARD_USER.firstName}
              </h1>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] border border-[#E4E4E7] text-[11px] font-medium">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  info
                </span>
                <span>Demonstration data</span>
              </span>
            </div>
            <p className="text-[14px] text-[#52525B]">
              Here&apos;s an overview of your technical skill development.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              onClick={() => handlePlaceholderAction('Upload Resume')}
            >
              Upload Resume
            </Button>
            <Button
              onClick={() => handlePlaceholderAction('Start Interview')}
              className="gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                play_arrow
              </span>
              <span>Start Interview</span>
            </Button>
          </div>
        </section>

        {/* Statistics Cards (4 KPIs) */}
        <section
          aria-label="Skill verification statistics"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
        >
          {KPI_STATS.map((kpi) => (
            <Card key={kpi.id} className="h-full shadow-xs flex flex-col justify-between gap-2">
              <header className="flex items-center justify-between gap-2">
                <h2 className="text-[13px] font-medium text-[#52525B]">{kpi.label}</h2>
                <span
                  className={`material-symbols-outlined text-[18px] ${kpi.iconColor}`}
                  aria-hidden="true"
                >
                  {kpi.icon}
                </span>
              </header>
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-headline text-[28px] leading-[36px] font-semibold text-[#111827] tabular-nums">
                  {kpi.value}
                </p>
                <span className={`text-[12px] font-medium tabular-nums ${kpi.metaClass}`}>
                  {kpi.meta}
                </span>
              </div>
            </Card>
          ))}
        </section>

        {/* Skill Overview Chart & Recent Activity */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Skill Overview (7 cols) */}
          <Card className="lg:col-span-7 shadow-xs flex flex-col justify-between gap-6">
            <header className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                  Skill Overview
                </h2>
                <p className="text-[13px] text-[#52525B]">
                  Distribution of 24 resume &amp; assessment skills by verification tier
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => handlePlaceholderAction('Skill Graph')}
                className="gap-1"
              >
                <span>Open Skill Graph</span>
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  arrow_forward
                </span>
              </Button>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              {/* SVG Donut Chart */}
              <div className="sm:col-span-5 flex items-center justify-center">
                <div className="relative w-40 h-40">
                  <svg
                    viewBox="0 0 120 120"
                    className="w-full h-full -rotate-90"
                    role="img"
                    aria-label="Skill distribution chart: 58% Verified, 17% Partially Verified, 25% Unverified"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="#ECECF0"
                      strokeWidth="14"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="14"
                      strokeDasharray="168.6 289.03"
                      strokeDashoffset="0"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="#B45309"
                      strokeWidth="14"
                      strokeDasharray="48.2 289.03"
                      strokeDashoffset="-168.6"
                    />
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="#71717A"
                      strokeWidth="14"
                      strokeDasharray="72.2 289.03"
                      strokeDashoffset="-216.8"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="font-headline text-[22px] font-semibold text-[#111827] tabular-nums">
                      58%
                    </span>
                    <span className="text-[11px] font-medium text-[#52525B]">Verified</span>
                  </div>
                </div>
              </div>

              {/* Breakdown Bars */}
              <div className="sm:col-span-7 flex flex-col gap-4">
                {SKILL_DISTRIBUTION.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${item.dotClass}`}
                          aria-hidden="true"
                        />
                        <span className="text-[13px] font-medium text-[#111827]">{item.label}</span>
                      </span>
                      <span className="font-mono text-[12px] font-medium text-[#111827] tabular-nums">
                        {item.count} skills ({item.percent}%)
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#F4F4F6] overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.barClass}`}
                        style={{ width: `${item.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <footer className="pt-3 border-t border-[#E4E4E7] text-[13px] text-[#52525B]">
              Evidence sources: 8 Coding Arena · 4 AI Interviews · 2 Code Defenses
            </footer>
          </Card>

          {/* Recent Activity (5 cols) */}
          <Card className="lg:col-span-5 shadow-xs flex flex-col gap-4">
            <header className="flex items-center justify-between">
              <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                Recent Activity
              </h2>
              <span className="text-[12px] font-medium text-[#52525B]">Last 7 days</span>
            </header>

            <ul className="flex flex-col divide-y divide-[#E4E4E7]">
              {RECENT_ACTIVITIES.map((act) => (
                <li
                  key={act.id}
                  className="py-2.5 first:pt-0 last:pb-0 flex items-start gap-2.5"
                >
                  <span
                    className={`mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${act.iconWrap}`}
                  >
                    <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                      {act.icon}
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] text-[#111827]">{act.title}</p>
                    <p className="text-[11px] font-medium text-[#52525B] tabular-nums">
                      {act.meta}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        {/* Recent Assessments Table */}
        <section className="bg-white border border-[#E4E4E7] rounded-xl shadow-xs overflow-hidden">
          <header className="px-6 py-4 border-b border-[#E4E4E7] flex items-center justify-between gap-4 flex-wrap">
            <div>
              <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                Recent Assessments
              </h2>
              <p className="text-[13px] text-[#52525B]">
                Click any assessment to inspect its evaluation breakdown
              </p>
            </div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => handlePlaceholderAction('Assessment Reports')}
            >
              View All Reports
            </Button>
          </header>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4E4E7] bg-[#F8F8FA]">
                  <th scope="col" className="px-6 py-2.5 text-[12px] font-medium text-[#52525B]">
                    Assessment Name
                  </th>
                  <th scope="col" className="px-6 py-2.5 text-[12px] font-medium text-[#52525B]">
                    Category
                  </th>
                  <th scope="col" className="px-6 py-2.5 text-[12px] font-medium text-[#52525B]">
                    Date
                  </th>
                  <th scope="col" className="px-6 py-2.5 text-[12px] font-medium text-[#52525B]">
                    Score
                  </th>
                  <th scope="col" className="px-6 py-2.5 text-[12px] font-medium text-[#52525B]">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7]">
                {RECENT_ASSESSMENTS.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedAssessment(row)}
                    className="cursor-pointer hover:bg-[#F8F8FA] transition-colors"
                  >
                    <td className="px-6 py-4 text-[14px] font-medium text-[#111827]">
                      {row.name}
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#52525B]">{row.category}</td>
                    <td className="px-6 py-4 text-[13px] text-[#52525B] tabular-nums">
                      {row.date}
                    </td>
                    <td className="px-6 py-4 font-mono text-[12px] font-medium text-[#111827] tabular-nums">
                      {row.score}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={row.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recommended Activities */}
        <section className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
              Recommended Activities
            </h2>
            <span className="text-[13px] text-[#52525B]">Prioritized by your skill gaps</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
            {RECOMMENDED_ACTIVITIES.map((rec) => (
              <Card
                key={rec.id}
                className="h-full shadow-xs flex flex-col justify-between gap-4"
              >
                <header className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#312E81] flex items-center justify-center">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        {rec.icon}
                      </span>
                    </span>
                    <span
                      className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${rec.badgeClass}`}
                    >
                      {rec.badge}
                    </span>
                  </div>
                  <h3 className="text-[15px] font-semibold text-[#111827] mt-1">{rec.title}</h3>
                  <p className="text-[13px] leading-[19px] text-[#52525B]">{rec.description}</p>
                </header>

                <footer className="flex items-center justify-between pt-3 border-t border-[#E4E4E7]">
                  <span className="text-[12px] font-medium text-[#52525B] tabular-nums">
                    {rec.duration}
                  </span>
                  <button
                    type="button"
                    onClick={() => handlePlaceholderAction(rec.cta)}
                    className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#EEF2FF] text-[#312E81] text-[12px] font-medium hover:bg-[#4F46E5] hover:text-white transition-colors cursor-pointer"
                  >
                    {rec.cta}
                  </button>
                </footer>
              </Card>
            ))}
          </div>
        </section>
      </div>

      {/* Assessment Quick Preview Modal */}
      <Modal
        isOpen={Boolean(selectedAssessment)}
        onClose={() => setSelectedAssessment(null)}
        title={selectedAssessment?.name}
        description={selectedAssessment?.category}
        cancelLabel="Close"
        confirmLabel="Open Full Report"
        onConfirm={() => {
          setSelectedAssessment(null);
          handlePlaceholderAction('Assessment Reports');
        }}
      >
        {selectedAssessment && (
          <div className="flex flex-col gap-3">
            <div className="p-4 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7] flex items-center justify-between">
              <div>
                <p className="text-[12px] font-medium text-[#52525B]">Evaluation Score</p>
                <p className="font-headline text-[22px] font-semibold text-[#111827] tabular-nums">
                  {selectedAssessment.score}
                </p>
              </div>
              <StatusBadge status={selectedAssessment.status} />
            </div>
            <p className="text-[13px] text-[#52525B]">
              Full conceptual breakdown, code diff, and AI interviewer transcript will be available
              in Assessment Reports once implemented.
            </p>
          </div>
        )}
      </Modal>
    </MainLayout>
  );
}

