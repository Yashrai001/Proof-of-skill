import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import EmptyState from '../components/common/EmptyState';
import {
  DEMO_SUBMISSIONS,
  EVALUATION_DIMENSIONS,
} from '../data/codeDefenseMockData';

export default function CodeDefensePage() {
  const { submissionId } = useParams();
  const navigate = useNavigate();
  const submission = submissionId ? DEMO_SUBMISSIONS[submissionId] : null;

  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [notice, setNotice] = useState('');

  if (!submission) {
    return (
      <MainLayout userEmail="aarav.mehta@iitb.ac.in">
        <div className="max-w-xl mx-auto py-12">
          <EmptyState
            title="Submission not found"
            description={`No demonstration submission matches ID "${submissionId || ''}". In Stage 3, submissions will be loaded from the FastAPI backend.`}
            actionLabel="Open Demo Submission"
            onAction={() => navigate('/code-defense/pos-alg-204-sub-1')}
          />
        </div>
      </MainLayout>
    );
  }

  const totalSteps = submission.questions.length;
  const currentQuestion = submission.questions[stepIndex];
  const currentAnswer = answers[currentQuestion.id] || '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentAnswer.trim()) {
      setError('Please enter your technical explanation before submitting.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      if (stepIndex + 1 < totalSteps) {
        setStepIndex((prev) => prev + 1);
      } else {
        setIsCompleted(true);
        setNotice(
          'Your demonstration responses were recorded locally. No score or Verified status was assigned because live Ollama evaluation is pending Stage 3.'
        );
      }
    }, 450);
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

        {/* Header Banner */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
                AI Code Defense
              </h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#312E81] text-[11px] font-medium whitespace-nowrap">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                  shield
                </span>
                <span>Demonstration Submission</span>
              </span>
            </div>
            <p className="text-[14px] text-[#52525B]">
              Explain your algorithmic choices for <strong>{submission.problemTitle}</strong> (
              <span className="font-mono text-[12px]">{submission.id}</span>).
            </p>
          </div>

          <span className="text-[12px] text-[#52525B]">
            Defense Step{' '}
            <span className="font-medium text-[#111827] tabular-nums">
              {isCompleted ? totalSteps : stepIndex + 1} of {totalSteps}
            </span>
          </span>
        </section>

        {/* Split Grid: Read-Only Code Viewer vs Defense Interaction */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Read-Only Submitted Code Viewer (Monaco) */}
          <article className="lg:col-span-6 bg-[#111116] border border-[#27272A] rounded-xl overflow-hidden flex flex-col">
            <header className="px-4 py-2.5 bg-[#1C1C24] border-b border-[#27272A] flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-[18px] text-[#818CF8]"
                  aria-hidden="true"
                >
                  code
                </span>
                <span className="text-[13px] font-medium text-[#F4F4F5]">
                  Submitted Solution · {submission.filename}
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#312E81] text-[#E0E7FF] font-mono text-[11px]">
                Read-only · {submission.highlightNote}
              </span>
            </header>

            <div className="h-[340px] w-full">
              <Editor
                height="100%"
                language={submission.language}
                theme="vs-dark"
                value={submission.code}
                options={{
                  readOnly: true,
                  minimap: { enabled: false },
                  fontSize: 13,
                  fontFamily: "'JetBrains Mono', monospace",
                  lineNumbers: 'on',
                  wordWrap: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                  padding: { top: 12, bottom: 12 },
                }}
              />
            </div>

            <div className="p-4 bg-[#1C1C24] border-t border-[#27272A] flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-[#818CF8]">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  edit_note
                </span>
                <span className="text-[12px] font-medium">Live Modification Requirement</span>
              </div>
              <p className="text-[13px] text-[#A1A1AA]">{submission.modificationPrompt}</p>
            </div>
          </article>

          {/* Right: Question Panel + Evaluation Dimensions */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {isCompleted ? (
              <Card className="flex flex-col items-center text-center gap-3 py-8">
                <span className="w-12 h-12 rounded-full bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center">
                  <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                    task_alt
                  </span>
                </span>
                <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                  Defense Responses Recorded (Demo)
                </h2>
                <p className="text-[13px] text-[#52525B] max-w-md">
                  You completed all {totalSteps} sample defense prompts. Actual scoring and skill
                  verification are <strong>pending Stage 3 Ollama evaluation</strong>.
                </p>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setStepIndex(0);
                    setIsCompleted(false);
                    setNotice('');
                  }}
                >
                  Review Questions
                </Button>
              </Card>
            ) : (
              <Card className="flex flex-col gap-4">
                <header className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#EEF2FF] text-[#312E81] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        psychology
                      </span>
                    </span>
                    <div>
                      <h2 className="text-[15px] font-semibold text-[#111827]">
                        Examiner Question (Sample)
                      </h2>
                      <p className="text-[11px] font-medium text-[#52525B]">
                        Focused on {currentQuestion.focus}
                      </p>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] font-mono text-[11px] tabular-nums">
                    {stepIndex + 1}/{totalSteps}
                  </span>
                </header>

                <p className="text-[14px] leading-relaxed text-[#111827] bg-[#F8F8FA] border border-[#E4E4E7] rounded-lg p-4">
                  &ldquo;{currentQuestion.text}&rdquo;
                </p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <label
                    htmlFor="defense-response"
                    className="text-[13px] font-medium text-[#111827]"
                  >
                    Your Technical Explanation
                  </label>
                  <textarea
                    id="defense-response"
                    rows={4}
                    disabled={isSubmitting}
                    value={currentAnswer}
                    onChange={(e) => {
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQuestion.id]: e.target.value,
                      }));
                      if (error) setError('');
                    }}
                    placeholder="Explain your reasoning, complexity, and edge cases..."
                    className="w-full rounded-lg border border-[#E4E4E7] bg-white text-[#111827] text-[14px] p-3 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent disabled:opacity-60"
                  />
                  {error && <p className="text-[12px] text-[#DC2626]">{error}</p>}

                  <div className="flex items-center justify-between gap-2 flex-wrap pt-1">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() =>
                        setNotice(
                          'Voice answer recording (Faster-Whisper) will be connected in Stage 3.'
                        )
                      }
                      className="gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        mic
                      </span>
                      <span>Record Voice Answer</span>
                    </Button>
                    <Button
                      type="submit"
                      size="sm"
                      disabled={isSubmitting}
                      className="gap-1.5"
                    >
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                        send
                      </span>
                      <span>
                        {isSubmitting
                          ? 'Saving...'
                          : stepIndex + 1 < totalSteps
                            ? 'Submit & Next'
                            : 'Finish Defense'}
                      </span>
                    </Button>
                  </div>
                </form>
              </Card>
            )}

            {/* 5 Evaluation Dimensions (Honest Pending State) */}
            <Card className="flex flex-col gap-3">
              <header className="flex items-center justify-between">
                <h2 className="text-[15px] font-semibold text-[#111827]">
                  Defense Evaluation Dimensions
                </h2>
                <span className="text-[11px] font-medium text-[#52525B]">Stage 3 Rubric</span>
              </header>

              <div className="flex flex-col gap-2">
                {EVALUATION_DIMENSIONS.map((dim) => (
                  <div
                    key={dim}
                    className="flex items-center justify-between gap-3 text-[13px]"
                  >
                    <span className="text-[#111827]">{dim}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] text-[11px] font-medium whitespace-nowrap">
                      Evaluation Pending
                    </span>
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

