import { useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Loader from '../components/common/Loader';
import {
  INITIAL_JOB_INPUT,
  SAMPLE_MATCH_RESULT,
} from '../data/jobAnalyzerMockData';

export default function JobAnalyzerPage() {
  const [form, setForm] = useState(INITIAL_JOB_INPUT);
  const [errors, setErrors] = useState({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(SAMPLE_MATCH_RESULT);
  const [notice, setNotice] = useState('');

  const handleAnalyze = (e) => {
    e.preventDefault();
    setNotice('');
    const nextErrors = {};
    if (!form.title.trim()) nextErrors.title = 'Job title is required.';
    if (!form.company.trim()) nextErrors.company = 'Company name is required.';
    if (!form.description.trim()) {
      nextErrors.description = 'Job description is required.';
    } else if (form.description.trim().length < 20) {
      nextErrors.description = 'Please enter at least 20 characters for analysis.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setResult({
        ...SAMPLE_MATCH_RESULT,
        summary: `Sample fit preview for ${form.company.trim()} · ${form.title.trim()}`,
      });
      setNotice(
        'Showing demonstration match data. Live Ollama JD extraction & Skill Graph matching will be connected in Stage 3.'
      );
    }, 500);
  };

  const handlePlaceholderAction = (label) => {
    setNotice(
      `"${label}" is not implemented yet. It will be linked once that page is built.`
    );
  };

  return (
    <MainLayout userEmail="aarav.mehta@iitb.ac.in">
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

        {/* Header */}
        <section className="flex flex-col gap-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
              Job Description Analyzer
            </h1>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] border border-[#E4E4E7] text-[11px] font-medium">
              Demonstration data
            </span>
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
                label="Job Title"
                name="jobTitle"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                error={errors.title}
              />

              <Input
                label="Company"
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
                <Loader label="Comparing role requirements against sample Skill Graph..." />
              </Card>
            )}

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
                    {result.counts.matched}
                  </div>
                  <div className="text-[11px] text-[#52525B]">Matched</div>
                </div>
                <div className="text-center">
                  <div className="font-headline text-[15px] font-semibold text-[#92400E] tabular-nums">
                    {result.counts.partial}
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

            {/* Skill Categories */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
              <Card padding="p-4" className="h-full flex flex-col gap-2">
                <h3 className="text-[13px] font-medium text-[#065F46]">Matching Skills</h3>
                <div className="flex flex-wrap gap-1.5">
                  {result.matching.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 rounded bg-[#ECFDF5] text-[#065F46] text-[11px] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>

              <Card padding="p-4" className="h-full flex flex-col gap-2">
                <h3 className="text-[13px] font-medium text-[#92400E]">Partially Matching</h3>
                <div className="flex flex-wrap gap-1.5">
                  {result.partial.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 rounded bg-[#FFFBEB] text-[#92400E] text-[11px] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>

              <Card padding="p-4" className="h-full flex flex-col gap-2">
                <h3 className="text-[13px] font-medium text-[#991B1B]">Missing Skills</h3>
                <div className="flex flex-wrap gap-1.5">
                  {result.missing.map((skill) => (
                    <span
                      key={skill}
                      className="px-2 py-1 rounded bg-[#FEF2F2] text-[#991B1B] text-[11px] font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            </div>

            {/* Recommended Actions */}
            <Card className="flex flex-col gap-3">
              <h3 className="text-[15px] font-semibold text-[#111827]">
                Recommended Actions to Reach 90%+ Fit
              </h3>
              <div className="divide-y divide-[#E4E4E7]">
                {result.actions.map((action) => (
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
                      onClick={() => handlePlaceholderAction(action.cta)}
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
            </Card>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

