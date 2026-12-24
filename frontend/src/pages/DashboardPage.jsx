import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import StatusBadge from '../components/common/StatusBadge';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import ErrorState from '../components/common/ErrorState';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const DONUT_CIRCUMFERENCE = 2 * Math.PI * 46;

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const [skills, setSkills] = useState([]);
  const [resumes, setResumes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  const fetchDashboardData = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const [skillsResp, resumesResp] = await Promise.all([
        api.get('/skills'),
        api.get('/resumes'),
      ]);
      setSkills(Array.isArray(skillsResp?.items) ? skillsResp.items : []);
      setResumes(Array.isArray(resumesResp) ? resumesResp : []);
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate('/login', { replace: true });
        return;
      }
      if (err.status === 0) {
        setErrorMsg('Unable to reach the backend server. Please verify it is running and retry.');
      } else {
        setErrorMsg('Failed to load dashboard data. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [logout, navigate]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const counts = useMemo(() => {
    const result = {
      total: skills.length,
      VERIFIED: 0,
      PARTIALLY_VERIFIED: 0,
      UNVERIFIED: 0,
      SELF_REPORTED: 0,
      MISSING: 0,
    };
    skills.forEach((s) => {
      if (s?.status in result) {
        result[s.status] += 1;
      }
    });
    return result;
  }, [skills]);

  const latestResume = resumes.length > 0 ? resumes[0] : null;
  const firstName = user?.full_name ? user.full_name.trim().split(/\s+/)[0] : 'there';

  const verifiedLen = counts.total > 0 ? (counts.VERIFIED / counts.total) * DONUT_CIRCUMFERENCE : 0;
  const partialLen =
    counts.total > 0 ? (counts.PARTIALLY_VERIFIED / counts.total) * DONUT_CIRCUMFERENCE : 0;
  const otherLen = Math.max(0, DONUT_CIRCUMFERENCE - verifiedLen - partialLen);

  const kpis = [
    {
      id: 'total',
      label: 'Total Skills',
      value: counts.total,
      meta: counts.total === 1 ? '1 skill tracked' : `${counts.total} skills tracked`,
      icon: 'hub',
      iconColor: 'text-[#4F46E5]',
      metaClass: 'text-[#52525B]',
    },
    {
      id: 'verified',
      label: 'Verified Skills',
      value: counts.VERIFIED,
      meta: counts.total > 0 ? `${Math.round((counts.VERIFIED / counts.total) * 100)}% of total` : '0%',
      icon: 'verified',
      iconColor: 'text-[#059669]',
      metaClass: 'text-[#065F46]',
    },
    {
      id: 'partial',
      label: 'Partially Verified',
      value: counts.PARTIALLY_VERIFIED,
      meta: 'Needs more proof',
      icon: 'pending',
      iconColor: 'text-[#B45309]',
      metaClass: 'text-[#92400E]',
    },
    {
      id: 'unverified',
      label: 'Unverified / Claimed',
      value: counts.UNVERIFIED + counts.SELF_REPORTED,
      meta: counts.MISSING > 0 ? `${counts.MISSING} missing` : 'Pending assessment',
      icon: 'help',
      iconColor: 'text-[#71717A]',
      metaClass: 'text-[#52525B]',
    },
  ];

  return (
    <MainLayout>
      <div className="flex flex-col gap-6">
        {/* Welcome Header */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
              Welcome back, {firstName}
            </h1>
            <p className="text-[14px] text-[#52525B]">
              Here&apos;s an overview of your actual technical skill profile.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="secondary" onClick={() => navigate('/resumes')}>
              Upload Resume
            </Button>
            <Button onClick={() => navigate('/job-analyzer')} className="gap-1.5">
              <span>Analyze Job Fit</span>
            </Button>
          </div>
        </section>

        {isLoading ? (
          <Card className="min-h-[260px] flex items-center justify-center">
            <Loader label="Loading your dashboard..." />
          </Card>
        ) : errorMsg ? (
          <Card className="min-h-[260px] flex items-center justify-center">
            <ErrorState
              title="Could not load dashboard"
              message={errorMsg}
              onRetry={fetchDashboardData}
            />
          </Card>
        ) : (
          <>
            {/* Statistics Cards (4 KPIs) */}
            <section
              aria-label="Skill verification statistics"
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
            >
              {kpis.map((kpi) => (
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

            {/* Skill Overview Chart & Resume Status */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
              {/* Skill Overview (7 cols) */}
              <Card className="lg:col-span-7 shadow-xs flex flex-col justify-between gap-6">
                <header className="flex items-center justify-between gap-2 flex-wrap">
                  <div>
                    <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                      Skill Overview
                    </h2>
                    <p className="text-[13px] text-[#52525B]">
                      {counts.total === 0
                        ? 'No skills recorded yet.'
                        : `Distribution of ${counts.total} stored skill${counts.total === 1 ? '' : 's'} by verification tier`}
                    </p>
                  </div>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => navigate('/skill-graph')}
                    className="gap-1"
                  >
                    <span>Open Skill Graph</span>
                    <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Button>
                </header>

                {counts.total === 0 ? (
                  <EmptyState
                    title="No skills in your profile yet"
                    description="Upload and parse a resume to populate your Skill Graph."
                    actionLabel="Go to Resume Analysis"
                    onAction={() => navigate('/resumes')}
                  />
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-5 flex items-center justify-center">
                      <div className="relative w-40 h-40">
                        <svg
                          viewBox="0 0 120 120"
                          className="w-full h-full -rotate-90"
                          role="img"
                          aria-label={`Skill distribution: ${counts.VERIFIED} verified, ${counts.PARTIALLY_VERIFIED} partially verified, ${counts.total - counts.VERIFIED - counts.PARTIALLY_VERIFIED} unverified or other`}
                        >
                          <circle cx="60" cy="60" r="46" fill="none" stroke="#ECECF0" strokeWidth="14" />
                          {verifiedLen > 0 && (
                            <circle
                              cx="60"
                              cy="60"
                              r="46"
                              fill="none"
                              stroke="#059669"
                              strokeWidth="14"
                              strokeDasharray={`${verifiedLen} ${DONUT_CIRCUMFERENCE}`}
                              strokeDashoffset="0"
                            />
                          )}
                          {partialLen > 0 && (
                            <circle
                              cx="60"
                              cy="60"
                              r="46"
                              fill="none"
                              stroke="#B45309"
                              strokeWidth="14"
                              strokeDasharray={`${partialLen} ${DONUT_CIRCUMFERENCE}`}
                              strokeDashoffset={-verifiedLen}
                            />
                          )}
                          {otherLen > 0 && (
                            <circle
                              cx="60"
                              cy="60"
                              r="46"
                              fill="none"
                              stroke="#A1A1AA"
                              strokeWidth="14"
                              strokeDasharray={`${otherLen} ${DONUT_CIRCUMFERENCE}`}
                              strokeDashoffset={-(verifiedLen + partialLen)}
                            />
                          )}
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="font-headline text-[22px] font-semibold text-[#111827] tabular-nums">
                            {counts.total}
                          </span>
                          <span className="text-[11px] text-[#52525B]">Skills</span>
                        </div>
                      </div>
                    </div>

                    <div className="sm:col-span-7 flex flex-col gap-2.5 text-[13px]">
                      <div className="flex items-center justify-between">
                        <StatusBadge status="Verified" />
                        <span className="font-mono font-semibold text-[#111827] tabular-nums">
                          {counts.VERIFIED}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <StatusBadge status="Partially Verified" />
                        <span className="font-mono font-semibold text-[#111827] tabular-nums">
                          {counts.PARTIALLY_VERIFIED}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <StatusBadge status="Unverified" />
                        <span className="font-mono font-semibold text-[#111827] tabular-nums">
                          {counts.UNVERIFIED}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <StatusBadge status="Self-Reported" />
                        <span className="font-mono font-semibold text-[#111827] tabular-nums">
                          {counts.SELF_REPORTED}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <StatusBadge status="Missing" />
                        <span className="font-mono font-semibold text-[#111827] tabular-nums">
                          {counts.MISSING}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </Card>

              {/* Resume Status (5 cols) */}
              <Card className="lg:col-span-5 shadow-xs flex flex-col justify-between gap-4">
                <div>
                  <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                    Resume Status
                  </h2>
                  <p className="text-[13px] text-[#52525B] mt-0.5">
                    Most recently uploaded resume in your account
                  </p>
                </div>

                {!latestResume ? (
                  <EmptyState
                    title="No resume uploaded yet"
                    description="Upload a PDF or DOCX resume to extract technical skill claims."
                    actionLabel="Upload Resume"
                    onAction={() => navigate('/resumes')}
                  />
                ) : (
                  <div className="flex flex-col gap-3">
                    <div className="p-3 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7]">
                      <p className="text-[14px] font-semibold text-[#111827] truncate">
                        {latestResume.original_filename || latestResume.title}
                      </p>
                      <p className="text-[12px] text-[#52525B] mt-1">
                        Status:{' '}
                        <span className="font-medium text-[#111827]">
                          {latestResume.has_parsed_data ? 'Parsed' : 'Uploaded (not yet parsed)'}
                        </span>
                      </p>
                    </div>
                    <Button
                      variant="secondary"
                      className="w-full"
                      onClick={() => navigate('/resumes')}
                    >
                      Open Resume Analysis
                    </Button>
                  </div>
                )}
              </Card>
            </section>

            {/* Assessment History — Honest Empty State */}
            <Card className="shadow-xs">
              <div className="flex items-center justify-between gap-2 mb-3">
                <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                  Recent Assessments
                </h2>
                <Button variant="secondary" size="sm" onClick={() => navigate('/reports')}>
                  View Reports
                </Button>
              </div>
              <EmptyState
                title="No assessment history yet"
                description="Assessment scores and verification evidence will appear here once assessment backend APIs are connected."
              />
            </Card>
          </>
        )}
      </div>
    </MainLayout>
  );
}
