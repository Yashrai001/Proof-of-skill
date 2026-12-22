import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { INITIAL_JOB_INPUT } from '../data/jobAnalyzerMockData';

const STATUS_BADGE_STYLES = {
  PARTIALLY_VERIFIED: {
    label: 'Partially Verified',
    cls: 'bg-[#FFFBEB] text-[#92400E] border border-[#F59E0B]/30',
  },
  UNVERIFIED: {
    label: 'Unverified',
    cls: 'bg-[#F4F4F6] text-[#52525B] border border-[#E4E4E7]',
  },
  SELF_REPORTED: {
    label: 'Self-Reported',
    cls: 'bg-[#FAFAFC] text-[#52525B] border border-[#D4D4D8]',
  },
};

function buildRecommendedActions(result) {
  if (!result) return [];
  const actions = [];

  if (result.missing.length > 0) {
    const names = result.missing.slice(0, 3).map((s) => s.name).join(', ');
    actions.push({
      id: 'act-missing',
      title: 'Practice and close missing requirements',
      description: `Missing from your profile: ${names}${result.missing.length > 3 ? ` (+${result.missing.length - 3} more)` : ''}.`,
      cta: 'Start Interview',
      to: '/interview',
      variant: 'primary-soft',
    });
  }

  if (result.partially_verified.length > 0) {
    const names = result.partially_verified.slice(0, 3).map((s) => s.name).join(', ');
    actions.push({
      id: 'act-partial',
      title: 'Complete verification for partially verified skills',
      description: `Currently partially verified: ${names}${result.partially_verified.length > 3 ? ` (+${result.partially_verified.length - 3} more)` : ''}.`,
      cta: 'Open Arena',
      to: '/arena',
      variant: 'secondary',
    });
  }

  const unverifiedOrSelf = [...result.unverified, ...result.self_reported];
  if (unverifiedOrSelf.length > 0) {
    const names = unverifiedOrSelf.slice(0, 3).map((s) => s.name).join(', ');
    actions.push({
      id: 'act-unverified',
      title: 'Add assessment evidence for claimed skills',
      description: `Not yet verified: ${names}${unverifiedOrSelf.length > 3 ? ` (+${unverifiedOrSelf.length - 3} more)` : ''}.`,
      cta: 'Start Interview',
      to: '/interview',
      variant: 'secondary',
    });
  }

  return actions;
}

export default function JobAnalyzerPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [form, setForm] = useState({
    title: INITIAL_JOB_INPUT.title || '',
    company: INITIAL_JOB_INPUT.company || '',
    description: INITIAL_JOB_INPUT.description || '',
  });
  const [errors, setErrors] = useState({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [apiError, setApiError] = useState('');

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (isAnalyzing) return;

    setApiError('');
    const nextErrors = {};
    const titleTrimmed = form.title.trim();
    const companyTrimmed = form.company.trim();
    const descTrimmed = form.description.trim();

    if (titleTrimmed.length > 200) {
      nextErrors.title = 'Job title must be 200 characters or fewer.';
    }
    if (companyTrimmed.length > 200) {
      nextErrors.company = 'Company name must be 200 characters or fewer.';
    }
    if (!descTrimmed) {
      nextErrors.description = 'Job description is required.';
    } else if (descTrimmed.length < 20) {
      nextErrors.description = 'Please enter at least 20 characters for analysis.';
    } else if (descTrimmed.length > 12000) {
      nextErrors.description = 'Job description must be 12,000 characters or fewer.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsAnalyzing(true);
    try {
      const payload = {
        title: titleTrimmed || null,
        company: companyTrimmed || null,
        description: descTrimmed,
      };
      const data = await api.post('/jobs/analyze', payload);
      setResult(data);
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate('/login', { replace: true });
        return;
      }
      if (err.status === 422) {
        setApiError(err.message || 'Please check the job details and try again.');
      } else if (err.status === 0) {
        setApiError('Unable to reach the backend server. Please verify it is running and retry.');
      } else {
        setApiError('Job analysis failed due to a server error. Please try again later.');
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reviewSkills = useMemo(() => {
    if (!result) return [];
    return [
      ...(result.partially_verified || []),
      ...(result.unverified || []),
      ...(result.self_reported || []),
    ];
  }, [result]);

  const actions = useMemo(() => buildRecommendedActions(result), [result]);

  return (
    <MainLayout>
      <div className="flex flex-col gap-6">
        {apiError && (
          <div
            role="alert"
            className="flex items-center justify-between gap-4 p-3 rounded-lg bg-[#FEF2F2] border border-[#DC2626]/30 text-[13px] text-[#991B1B]"
          >
            <span>{apiError}</span>
            <button
              type="button"
              onClick={() => setApiError('')}
              aria-label="Dismiss error"
              className="text-[#991B1B] hover:opacity-70 cursor-pointer font-medium"
            >
              &times;
            </button>
          </div>
        )}

        {/* Header */}
        <section className="flex flex-col gap-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
              Job Description Analyzer
            </h1>
            {result && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] border border-[#E4E4E7] text-[11px] font-medium">
                {result.ai_used ? 'AI-assisted analysis' : 'Deterministic analysis'}
              </span>
            )}
          </div>
          <p className="text-[14px] text-[#52525B]">
            Compare any target role against your verified Skill Graph to surface exact proof gaps
            before applying.
          </p>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Job Input Form */}
          <Card className="lg:col-span-5">
            <form onSubmit={handleAnalyze} className="flex flex-col gap-4" noValidate>
              <h2 className="text-[15px] font-semibold text-[#111827]">Target Role Details</h2>

              <Input
                label="Job Title (Optional)"
                name="jobTitle"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                error={errors.title}
              />

              <Input
                label="Company (Optional)"
                name="company"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                error={errors.company}
              />

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="job-desc"
                  className="text-[13px] font-medium text-[#111827]"
                >
                  Job Description
                </label>
                <textarea
                  id="job-desc"
                  rows={7}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className={`w-full p-3 text-sm bg-white border rounded-lg text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent ${
                    errors.description ? 'border-[#DC2626]' : 'border-[#E4E4E7]'
                  }`}
                />
                {errors.description && (
                  <p className="text-xs text-[#DC2626]">{errors.description}</p>
                )}
              </div>

              <Button type="submit" disabled={isAnalyzing} className="w-full gap-1.5">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  fact_check
                </span>
                <span>{isAnalyzing ? 'Analyzing...' : 'Analyze Job Fit'}</span>
              </Button>
            </form>
          </Card>

          {/* Right: Skill Match Overview & Breakdown */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {isAnalyzing && (
              <Card className="bg-[#EEF2FF] border-[#4F46E5]/30">
                <Loader label="Analyzing job description against your stored skills..." />
              </Card>
            )}

            {!isAnalyzing && !result && (
              <Card>
                <EmptyState
                  title="No analysis yet"
                  description="Enter a job description on the left and click Analyze Job Fit to compare role requirements against your actual skill statuses."
                />
              </Card>
            )}

            {result && (
              <>
                {/* Match Overview Card */}
                <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#52525B]">
                      Verified Skill Match
                    </span>
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="font-headline text-[28px] leading-[36px] font-semibold text-[#111827] tabular-nums">
                        {result.score}%
                      </span>
                      <span className="text-[13px] text-[#52525B]">{result.summary}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="text-center">
                      <div className="font-headline text-[15px] font-semibold text-[#065F46] tabular-nums">
                        {result.counts.verified}
                      </div>
                      <div className="text-[11px] text-[#52525B]">Verified</div>
                    </div>
                    <div className="text-center">
                      <div className="font-headline text-[15px] font-semibold text-[#92400E] tabular-nums">
                        {result.counts.partially_verified}
                      </div>
                      <div className="text-[11px] text-[#52525B]">Partial</div>
                    </div>
                    <div className="text-center">
                      <div className="font-headline text-[15px] font-semibold text-[#991B1B] tabular-nums">
                        {result.counts.missing}
                      </div>
                      <div className="text-[11px] text-[#52525B]">Missing</div>
                    </div>
                  </div>
                </Card>

                {result.counts.total_required === 0 ? (
                  <Card>
                    <EmptyState
                      title="No recognizable technical skills found"
                      description="The backend did not identify technical skill requirements in this job description. Try pasting a more detailed role description."
                    />
                  </Card>
                ) : (
                  <>
                    {/* Skill Categories */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                      <Card padding="p-4" className="h-full flex flex-col gap-2">
                        <h3 className="text-[13px] font-medium text-[#065F46]">
                          Verified Skills
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {result.verified.length === 0 ? (
                            <span className="text-[12px] text-[#52525B]">None verified yet</span>
                          ) : (
                            result.verified.map((skill) => (
                              <span
                                key={`v-${skill.name}`}
                                className="px-2 py-1 rounded bg-[#ECFDF5] text-[#065F46] text-[11px] font-medium"
                              >
                                {skill.name}
                              </span>
                            ))
                          )}
                        </div>
                      </Card>

                      <Card padding="p-4" className="h-full flex flex-col gap-2">
                        <h3 className="text-[13px] font-medium text-[#92400E]">
                          Partial &amp; Unverified
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {reviewSkills.length === 0 ? (
                            <span className="text-[12px] text-[#52525B]">None in this category</span>
                          ) : (
                            reviewSkills.map((skill) => {
                              const meta =
                                STATUS_BADGE_STYLES[skill.status] ||
                                STATUS_BADGE_STYLES.UNVERIFIED;
                              return (
                                <span
                                  key={`r-${skill.status}-${skill.name}`}
                                  className={`px-2 py-1 rounded text-[11px] font-medium ${meta.cls}`}
                                  title={meta.label}
                                >
                                  {skill.name} · {meta.label}
                                </span>
                              );
                            })
                          )}
                        </div>
                      </Card>

                      <Card padding="p-4" className="h-full flex flex-col gap-2">
                        <h3 className="text-[13px] font-medium text-[#991B1B]">
                          Missing Skills
                        </h3>
                        <div className="flex flex-wrap gap-1.5">
                          {result.missing.length === 0 ? (
                            <span className="text-[12px] text-[#52525B]">No missing skills</span>
                          ) : (
                            result.missing.map((skill) => (
                              <span
                                key={`m-${skill.name}`}
                                className="px-2 py-1 rounded bg-[#FEF2F2] text-[#991B1B] text-[11px] font-medium"
                              >
                                {skill.name}
                              </span>
                            ))
                          )}
                        </div>
                      </Card>
                    </div>

                    {/* Recommended Actions */}
                    <Card className="flex flex-col gap-3">
                      <h3 className="text-[15px] font-semibold text-[#111827]">
                        Recommended Next Steps
                      </h3>
                      {actions.length === 0 ? (
                        <p className="text-[13px] text-[#52525B]">
                          All identified role requirements are currently verified in your profile.
                        </p>
                      ) : (
                        <div className="divide-y divide-[#E4E4E7]">
                          {actions.map((action) => (
                            <div
                              key={action.id}
                              className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div>
                                <p className="text-[14px] text-[#111827]">{action.title}</p>
                                <p className="text-[13px] text-[#52525B]">{action.description}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => navigate(action.to)}
                                className={`px-4 py-1.5 rounded-lg text-[12px] font-medium whitespace-nowrap self-start sm:self-center cursor-pointer transition-colors ${
                                  action.variant === 'primary-soft'
                                    ? 'bg-[#EEF2FF] text-[#312E81] hover:bg-[#4F46E5] hover:text-white'
                                    : 'bg-white border border-[#E4E4E7] text-[#111827] hover:bg-[#F8F8FA]'
                                }`}
                              >
                                {action.cta}
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </Card>
                  </>
                )}
              </>
            )}
          </div>
        </section>
      </div>
    </MainLayout>
  );
}
