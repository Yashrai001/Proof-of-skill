import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import StatusBadge from '../components/common/StatusBadge';
import Modal from '../components/common/Modal';
import {
  EVALUATION_DIMENSIONS,
  VERIFIED_STRENGTHS,
  PRIORITY_IMPROVEMENTS,
  ASSESSMENT_HISTORY,
} from '../data/assessmentReportsMockData';

export default function AssessmentReportsPage() {
  const navigate = useNavigate();
  const [selectedReport, setSelectedReport] = useState(null);

  return (
    <MainLayout userEmail="aarav.mehta@iitb.ac.in">
      <div className="flex flex-col gap-6">
        {/* Page Title & Overall Confidence */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
                Assessment Reports
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] border border-[#E4E4E7] text-[11px] font-medium">
                Demonstration data
              </span>
            </div>
            <p className="text-[14px] text-[#52525B]">
              Evidence-backed evaluation across 7 technical dimensions, distinguishing unassessed
              skills from low scores.
            </p>
          </div>

          <Card padding="px-5 py-3" className="flex items-center gap-4 self-start sm:self-auto">
            <div className="flex flex-col">
              <span className="text-[11px] font-medium text-[#52525B]">Overall Confidence</span>
              <span className="font-headline text-[22px] font-semibold text-[#111827] tabular-nums">
                84%
              </span>
            </div>
            <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] text-[11px] font-medium whitespace-nowrap">
              Sample Strong
            </span>
          </Card>
        </section>

        {/* Charts Row */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* SVG Radar Chart */}
          <Card className="lg:col-span-5 flex flex-col justify-between gap-4">
            <header className="flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-[#111827]">Competency Radar</h2>
              <span className="text-[11px] font-medium text-[#52525B]">7 Dimensions (Demo)</span>
            </header>

            <div className="flex items-center justify-center py-2">
              <svg
                viewBox="0 0 300 260"
                className="w-full max-w-[300px]"
                role="img"
                aria-label="7-dimension technical competency radar chart (demonstration data)"
              >
                <polygon
                  points="150,35 228,72 247,156 193,225 107,225 53,156 72,72"
                  fill="none"
                  stroke="#E4E4E7"
                  strokeWidth="1"
                />
                <polygon
                  points="150,65 205,91 218,150 180,198 120,198 82,150 95,91"
                  fill="none"
                  stroke="#E4E4E7"
                  strokeWidth="1"
                />
                <polygon
                  points="150,95 182,110 189,144 167,171 133,171 111,144 118,110"
                  fill="none"
                  stroke="#E4E4E7"
                  strokeWidth="1"
                />
                <line x1="150" y1="130" x2="150" y2="35" stroke="#E4E4E7" strokeWidth="1" />
                <line x1="150" y1="130" x2="228" y2="72" stroke="#E4E4E7" strokeWidth="1" />
                <line x1="150" y1="130" x2="247" y2="156" stroke="#E4E4E7" strokeWidth="1" />
                <line x1="150" y1="130" x2="193" y2="225" stroke="#E4E4E7" strokeWidth="1" />
                <line x1="150" y1="130" x2="107" y2="225" stroke="#E4E4E7" strokeWidth="1" />
                <line x1="150" y1="130" x2="53" y2="156" stroke="#E4E4E7" strokeWidth="1" />
                <line x1="150" y1="130" x2="72" y2="72" stroke="#E4E4E7" strokeWidth="1" />
                <polygon
                  points="150,44 218,79 231,152 186,210 135,160 76,148 83,79"
                  fill="#4F46E5"
                  fillOpacity="0.16"
                  stroke="#4F46E5"
                  strokeWidth="2"
                />
                <text x="150" y="22" textAnchor="middle" fill="#52525B" fontSize="10">
                  Problem Solving
                </text>
                <text x="242" y="68" textAnchor="start" fill="#52525B" fontSize="10">
                  Algorithms
                </text>
                <text x="255" y="160" textAnchor="start" fill="#52525B" fontSize="10">
                  Code Quality
                </text>
                <text x="198" y="242" textAnchor="middle" fill="#52525B" fontSize="10">
                  Code Defense
                </text>
                <text x="102" y="242" textAnchor="middle" fill="#71717A" fontSize="10">
                  System Design
                </text>
                <text x="45" y="160" textAnchor="end" fill="#52525B" fontSize="10">
                  Data Struct.
                </text>
                <text x="64" y="68" textAnchor="end" fill="#52525B" fontSize="10">
                  Communication
                </text>
              </svg>
            </div>
          </Card>

          {/* 7 Evaluation Dimensions Breakdown */}
          <Card className="lg:col-span-7 flex flex-col gap-4">
            <header className="flex items-center justify-between gap-2 flex-wrap">
              <h2 className="text-[15px] font-semibold text-[#111827]">
                7 Evaluation Dimensions
              </h2>
              <span className="text-[11px] font-medium text-[#52525B]">
                Weighted by verified evidence
              </span>
            </header>

            <div className="flex flex-col gap-4">
              {EVALUATION_DIMENSIONS.map((dim) => (
                <div key={dim.label} className="flex flex-col gap-1">
                  <div className="flex items-center justify-between text-[13px]">
                    <span className="text-[#111827]">{dim.label}</span>
                    <span
                      className={`font-mono text-[12px] font-medium tabular-nums ${
                        dim.displayClass || 'text-[#111827]'
                      }`}
                    >
                      {dim.display}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[#F4F4F6] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${dim.barClass}`}
                      style={{ width: `${dim.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* Strength & Improvement Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
          <Card className="h-full flex flex-col gap-2">
            <header className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[18px] text-[#065F46]"
                aria-hidden="true"
              >
                trending_up
              </span>
              <h2 className="text-[15px] font-semibold text-[#111827]">Verified Strengths</h2>
            </header>
            <ul className="flex flex-col gap-1.5 text-[13px] text-[#52525B] list-disc pl-5">
              {VERIFIED_STRENGTHS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>

          <Card className="h-full flex flex-col gap-2">
            <header className="flex items-center gap-2">
              <span
                className="material-symbols-outlined text-[18px] text-[#92400E]"
                aria-hidden="true"
              >
                flag
              </span>
              <h2 className="text-[15px] font-semibold text-[#111827]">
                Priority Improvements
              </h2>
            </header>
            <ul className="flex flex-col gap-1.5 text-[13px] text-[#52525B] list-disc pl-5">
              {PRIORITY_IMPROVEMENTS.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Card>
        </section>

        {/* Assessment History Table */}
        <section className="bg-white border border-[#E4E4E7] rounded-xl overflow-hidden">
          <header className="px-6 py-4 border-b border-[#E4E4E7] flex items-center justify-between gap-2">
            <h2 className="text-[15px] font-semibold text-[#111827]">Assessment History</h2>
            <span className="text-[11px] font-medium text-[#52525B]">
              {ASSESSMENT_HISTORY.length} demonstration sessions
            </span>
          </header>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E4E4E7] bg-[#F8F8FA]">
                  <th className="px-6 py-2.5 text-[12px] font-medium text-[#52525B]">
                    Assessment Name
                  </th>
                  <th className="px-6 py-2.5 text-[12px] font-medium text-[#52525B]">
                    Category
                  </th>
                  <th className="px-6 py-2.5 text-[12px] font-medium text-[#52525B]">Date</th>
                  <th className="px-6 py-2.5 text-[12px] font-medium text-[#52525B]">Score</th>
                  <th className="px-6 py-2.5 text-[12px] font-medium text-[#52525B]">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E7]">
                {ASSESSMENT_HISTORY.map((row) => (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedReport(row)}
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
      </div>

      <Modal
        isOpen={Boolean(selectedReport)}
        onClose={() => setSelectedReport(null)}
        title={selectedReport?.name}
        description={`${selectedReport?.category} · ${selectedReport?.date} (Demo)`}
        cancelLabel="Close"
        confirmLabel="Open Module"
        onConfirm={() => {
          const target = selectedReport?.route;
          setSelectedReport(null);
          if (target) navigate(target);
        }}
      >
        {selectedReport && (
          <div className="flex flex-col gap-3">
            <div className="p-4 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7] flex items-center justify-between">
              <div>
                <p className="text-[12px] font-medium text-[#52525B]">Sample Score</p>
                <p className="font-headline text-[22px] font-semibold text-[#111827] tabular-nums">
                  {selectedReport.score}
                </p>
              </div>
              <StatusBadge status={selectedReport.status} />
            </div>
            <p className="text-[13px] text-[#52525B]">
              Live evidence transcripts and rubric breakdowns will be loaded from the FastAPI
              backend in Stage 3.
            </p>
          </div>
        )}
      </Modal>
    </MainLayout>
  );
}

