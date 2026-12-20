import { useState } from 'react';
import Editor from '@monaco-editor/react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import { LANGUAGES, SAMPLE_PROBLEMS } from '../data/codingArenaMockData';

const DIFFICULTY_STYLES = {
  Easy: 'bg-[#ECFDF5] text-[#065F46]',
  Medium: 'bg-[#FFFBEB] text-[#92400E]',
  Hard: 'bg-[#FEF2F2] text-[#991B1B]',
};

export default function CodingArenaPage() {
  const [problemIndex, setProblemIndex] = useState(0);
  const [languageId, setLanguageId] = useState('cpp');
  const [resultTab, setResultTab] = useState('tests');
  const [selectedTestIdx, setSelectedTestIdx] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [consoleMessage, setConsoleMessage] = useState(
    'Ready. Docker sandbox execution is not connected yet (Stage 3). Code runs will never execute directly in the browser or FastAPI host.'
  );

  // Preserve edited code per problem + language
  const [codeMap, setCodeMap] = useState({});

  const problem = SAMPLE_PROBLEMS[problemIndex];
  const language = LANGUAGES.find((l) => l.id === languageId) || LANGUAGES[0];
  const codeKey = `${problem.id}:${languageId}`;
  const currentCode =
    codeMap[codeKey] !== undefined
      ? codeMap[codeKey]
      : problem.starterCode[languageId];

  const handleCodeChange = (value) => {
    setCodeMap((prev) => ({ ...prev, [codeKey]: value ?? '' }));
  };

  const handleReset = () => {
    setCodeMap((prev) => ({
      ...prev,
      [codeKey]: problem.starterCode[languageId],
    }));
    setConsoleMessage(`Reset ${language.filename} to starter code.`);
  };

  const handleRunOrSubmit = (mode) => {
    setIsRunning(true);
    setResultTab('console');
    setTimeout(() => {
      setIsRunning(false);
      setConsoleMessage(
        `[${mode}] Docker sandbox backend is not connected yet (Stage 3). No code was executed and no pass/fail result was fabricated.`
      );
    }, 400);
  };

  return (
    <MainLayout userEmail="aarav.mehta@iitb.ac.in">
      <div className="flex flex-col gap-4">
        {/* Arena Session Bar */}
        <Card
          padding="px-5 py-3.5"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="flex flex-col gap-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-headline text-[18px] font-semibold text-[#111827]">
                {problem.topic}
              </h1>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap ${
                  DIFFICULTY_STYLES[problem.difficulty] || DIFFICULTY_STYLES.Medium
                }`}
              >
                {problem.difficulty}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] border border-[#E4E4E7] text-[11px] font-medium">
                Demonstration data
              </span>
            </div>
            <p className="text-[12px] text-[#52525B]">
              Challenge {problemIndex + 1} of {SAMPLE_PROBLEMS.length} · Isolated Docker execution
              pending Stage 3
            </p>
          </div>

          <div className="flex items-center gap-2">
            {SAMPLE_PROBLEMS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setProblemIndex(idx);
                  setSelectedTestIdx(0);
                }}
                aria-label={`Switch to challenge ${idx + 1}`}
                className={`px-2.5 py-1 rounded-lg text-[12px] font-medium border transition-colors cursor-pointer ${
                  idx === problemIndex
                    ? 'bg-[#EEF2FF] text-[#4F46E5] border-[#4F46E5]/40'
                    : 'bg-white text-[#52525B] border-[#E4E4E7] hover:bg-[#F8F8FA]'
                }`}
              >
                #{idx + 1}
              </button>
            ))}
          </div>
        </Card>

        {/* IDE Workspace */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          {/* Left: Problem Description */}
          <Card className="lg:col-span-5 flex flex-col gap-5">
            <header className="flex items-center justify-between gap-2 pb-3 border-b border-[#E4E4E7]">
              <div className="flex items-center gap-2">
                <span
                  className="material-symbols-outlined text-[18px] text-[#4F46E5]"
                  aria-hidden="true"
                >
                  assignment
                </span>
                <h2 className="text-[15px] font-semibold text-[#111827]">{problem.title}</h2>
              </div>
              <span className="font-mono text-[11px] font-medium text-[#52525B] shrink-0">
                {problem.code}
              </span>
            </header>

            <p className="text-[14px] leading-relaxed text-[#111827]">{problem.description}</p>

            <div className="flex flex-col gap-2">
              <h3 className="text-[13px] font-semibold text-[#111827]">Examples</h3>
              {problem.examples.map((ex, i) => (
                <div
                  key={`${problem.id}-ex-${i}`}
                  className="rounded-lg bg-[#F8F8FA] border border-[#E4E4E7] p-3 flex flex-col gap-1 font-mono text-[12px] text-[#111827]"
                >
                  <div>
                    <span className="text-[#52525B]">Input:</span> {ex.input}
                  </div>
                  <div>
                    <span className="text-[#52525B]">Output:</span> {ex.output}
                  </div>
                  {ex.explanation && (
                    <div className="text-[#52525B] font-sans text-[12px] mt-1">
                      {ex.explanation}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-[13px] font-semibold text-[#111827]">Constraints</h3>
              <ul className="flex flex-col gap-1 text-[12px] text-[#52525B] font-mono">
                {problem.constraints.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </Card>

          {/* Right: Monaco Editor + Output Panel */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <article className="bg-[#111116] border border-[#27272A] rounded-xl overflow-hidden flex flex-col">
              {/* Editor Toolbar */}
              <header className="px-4 py-2.5 bg-[#1C1C24] border-b border-[#27272A] flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2.5">
                  <label htmlFor="lang-select" className="sr-only">
                    Programming language
                  </label>
                  <select
                    id="lang-select"
                    value={languageId}
                    onChange={(e) => setLanguageId(e.target.value)}
                    className="px-2.5 py-1 rounded bg-[#23232D] border border-[#27272A] text-[#F4F4F5] text-[12px] font-medium focus:outline-none focus:ring-1 focus:ring-[#4F46E5]"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.label}
                      </option>
                    ))}
                  </select>
                  <span className="font-mono text-[12px] text-[#A1A1AA]">
                    {language.filename}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleReset}
                    disabled={isRunning}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#23232D] text-[#F4F4F5] border border-[#27272A] text-[12px] font-medium hover:bg-[#2C2C38] disabled:opacity-50 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      restart_alt
                    </span>
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRunOrSubmit('Run Tests')}
                    disabled={isRunning}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#23232D] text-[#F4F4F5] border border-[#27272A] text-[12px] font-medium hover:bg-[#2C2C38] disabled:opacity-50 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      play_arrow
                    </span>
                    <span>{isRunning ? 'Running...' : 'Run Tests'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRunOrSubmit('Submit Solution')}
                    disabled={isRunning}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#4F46E5] text-white text-[12px] font-medium hover:bg-[#6366F1] disabled:opacity-50 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Submit Solution</span>
                  </button>
                </div>
              </header>

              {/* Monaco Editor */}
              <div className="h-[360px] w-full">
                <Editor
                  height="100%"
                  language={language.monacoLang}
                  theme="vs-dark"
                  value={currentCode}
                  onChange={handleCodeChange}
                  options={{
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
            </article>

            {/* Test Cases & Console Output Panel */}
            <article className="bg-white border border-[#E4E4E7] rounded-xl overflow-hidden flex flex-col">
              <header className="px-4 py-2.5 border-b border-[#E4E4E7] flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1.5" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={resultTab === 'tests'}
                    onClick={() => setResultTab('tests')}
                    className={`px-2.5 py-1 rounded text-[12px] font-medium cursor-pointer ${
                      resultTab === 'tests'
                        ? 'bg-[#EEF2FF] text-[#312E81]'
                        : 'text-[#52525B] hover:bg-[#F4F4F6]'
                    }`}
                  >
                    Sample Test Cases ({problem.examples.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={resultTab === 'console'}
                    onClick={() => setResultTab('console')}
                    className={`px-2.5 py-1 rounded text-[12px] font-medium cursor-pointer ${
                      resultTab === 'console'
                        ? 'bg-[#EEF2FF] text-[#312E81]'
                        : 'text-[#52525B] hover:bg-[#F4F4F6]'
                    }`}
                  >
                    Console Output
                  </button>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] text-[11px] font-medium">
                  Docker sandbox pending Stage 3
                </span>
              </header>

              <div className="p-4">
                {resultTab === 'tests' ? (
                  <div className="flex flex-col gap-3">
                    <div className="flex gap-2 flex-wrap">
                      {problem.examples.map((_, idx) => (
                        <button
                          key={`${problem.id}-tc-${idx}`}
                          type="button"
                          onClick={() => setSelectedTestIdx(idx)}
                          className={`px-2.5 py-1 rounded text-[12px] font-medium border cursor-pointer ${
                            selectedTestIdx === idx
                              ? 'bg-[#18181B] text-white border-[#18181B]'
                              : 'bg-white text-[#52525B] border-[#E4E4E7]'
                          }`}
                        >
                          Case {idx + 1}
                        </button>
                      ))}
                    </div>
                    <div className="p-3 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7] font-mono text-[12px] text-[#111827] flex flex-col gap-1">
                      <div>
                        <span className="text-[#52525B]">Input:</span>{' '}
                        {problem.examples[selectedTestIdx]?.input}
                      </div>
                      <div>
                        <span className="text-[#52525B]">Expected Output:</span>{' '}
                        {problem.examples[selectedTestIdx]?.output}
                      </div>
                      <div className="text-[#52525B] font-sans text-[12px] mt-1">
                        Actual Output: Not executed yet (requires Stage 3 Docker sandbox).
                      </div>
                    </div>
                  </div>
                ) : (
                  <pre className="p-3 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7] font-mono text-[12px] text-[#111827] whitespace-pre-wrap">
                    {consoleMessage}
                  </pre>
                )}
              </div>
            </article>
          </div>
        </section>
      </div>
    </MainLayout>
  );
}

