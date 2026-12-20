import { useEffect, useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Dropdown from '../components/common/Dropdown';
import Loader from '../components/common/Loader';
import Modal from '../components/common/Modal';
import {
  INTERVIEW_TOPICS,
  DIFFICULTY_LEVELS,
  SAMPLE_QUESTIONS,
} from '../data/interviewMockData';

function formatTime(totalSeconds) {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function InterviewPage() {
  const [view, setView] = useState('setup'); // 'setup' | 'room' | 'completed'
  const [topic, setTopic] = useState(INTERVIEW_TOPICS[0].value);
  const [difficulty, setDifficulty] = useState('Intermediate');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answerInput, setAnswerInput] = useState('');
  const [inputError, setInputError] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [history, setHistory] = useState([]);
  const [confirmEndOpen, setConfirmEndOpen] = useState(false);

  useEffect(() => {
    if (view !== 'room' || isPaused) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [view, isPaused]);

  const currentQuestion = SAMPLE_QUESTIONS[currentIndex];
  const totalQuestions = SAMPLE_QUESTIONS.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  const handleStart = () => {
    setView('room');
    setCurrentIndex(0);
    setAnswerInput('');
    setInputError('');
    setIsPaused(false);
    setSecondsLeft(15 * 60);
    setHistory([
      {
        role: 'ai',
        text: SAMPLE_QUESTIONS[0].text,
      },
    ]);
  };

  const handleSubmitAnswer = (e) => {
    e.preventDefault();
    if (!answerInput.trim()) {
      setInputError('Please enter your answer before submitting.');
      return;
    }
    setInputError('');
    const submittedText = answerInput.trim();
    setAnswerInput('');
    setIsProcessing(true);

    setHistory((prev) => [...prev, { role: 'user', text: submittedText }]);

    setTimeout(() => {
      setIsProcessing(false);
      if (currentIndex + 1 < totalQuestions) {
        const nextIndex = currentIndex + 1;
        setCurrentIndex(nextIndex);
        setHistory((prev) => [
          ...prev,
          { role: 'ai', text: SAMPLE_QUESTIONS[nextIndex].text },
        ]);
      } else {
        setView('completed');
      }
    }, 500);
  };

  const handleEndInterview = () => {
    setConfirmEndOpen(false);
    setView('completed');
  };

  const handleRestart = () => {
    setView('setup');
    setHistory([]);
    setInputError('');
  };

  return (
    <MainLayout userEmail="aarav.mehta@iitb.ac.in">
      <div className="flex flex-col gap-6">
        {/* Header */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
                AI Technical Interview
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] border border-[#E4E4E7] text-[11px] font-medium">
                Frontend preview · No live AI/Voice yet
              </span>
            </div>
            <p className="text-[14px] text-[#52525B]">
              Practice answering adaptive technical questions. Live Ollama, Faster-Whisper, and
              Piper integration will be connected in Stage 3.
            </p>
          </div>
        </section>

        {/* VIEW 1: SETUP */}
        {view === 'setup' && (
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <Card className="lg:col-span-7 flex flex-col gap-4">
              <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                Configure Session
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Dropdown
                  label="Interview Topic"
                  name="topic"
                  options={INTERVIEW_TOPICS}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                />
                <Dropdown
                  label="Difficulty"
                  name="difficulty"
                  options={DIFFICULTY_LEVELS}
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                />
              </div>

              <div className="p-4 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7] flex flex-col gap-1.5">
                <span className="text-[12px] font-medium text-[#111827]">
                  Preparation instructions
                </span>
                <ul className="text-[13px] text-[#52525B] list-disc pl-4 space-y-1">
                  <li>Find a quiet environment</li>
                  <li>Use text mode in this Stage 2 preview</li>
                  <li>Explain trade-offs, not just definitions</li>
                </ul>
              </div>
            </Card>

            <Card className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="text-[15px] font-semibold text-[#111827]">Device Readiness</h2>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between p-2.5 rounded-lg border border-[#E4E4E7]">
                  <span className="flex items-center gap-2 text-[13px] text-[#111827]">
                    <span className="material-symbols-outlined text-[18px] text-[#52525B]" aria-hidden="true">
                      mic
                    </span>
                    <span>Microphone (Faster-Whisper)</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] text-[11px] font-medium">
                    Stage 3
                  </span>
                </div>
                <div className="flex items-center justify-between p-2.5 rounded-lg border border-[#E4E4E7]">
                  <span className="flex items-center gap-2 text-[13px] text-[#111827]">
                    <span className="material-symbols-outlined text-[18px] text-[#52525B]" aria-hidden="true">
                      videocam
                    </span>
                    <span>Camera (WebRTC)</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] text-[11px] font-medium">
                    Stage 3
                  </span>
                </div>
              </div>
              <Button onClick={handleStart} className="w-full">
                Start Interview
              </Button>
            </Card>
          </section>
        )}

        {/* VIEW 2: INTERVIEW ROOM */}
        {view === 'room' && (
          <section className="flex flex-col gap-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
              {/* Left: Question & Conversation */}
              <div className="lg:col-span-8 flex flex-col gap-4">
                <Card className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#EEF2FF] text-[#312E81] flex items-center justify-center ring-4 ring-[#EEF2FF]/60 shrink-0">
                        <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                          graphic_eq
                        </span>
                      </div>
                      <div>
                        <p className="text-[15px] font-semibold text-[#111827]">
                          Proof-of-Skill AI Interviewer
                        </p>
                        <p className="text-[11px] font-medium text-[#4F46E5]">
                          {isPaused
                            ? 'Session paused'
                            : isProcessing
                              ? 'Loading next sample question...'
                              : 'Waiting for your text response'}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#F4F4F6] text-[#52525B] text-[12px] font-medium tabular-nums">
                      Question {currentIndex + 1} of {totalQuestions}
                    </span>
                  </div>

                  <div className="p-4 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7]">
                    <p className="font-headline text-[18px] leading-[26px] font-semibold text-[#111827]">
                      &ldquo;{currentQuestion.text}&rdquo;
                    </p>
                  </div>
                </Card>

                <Card className="flex flex-col gap-4">
                  <div className="flex flex-col gap-3 max-h-64 overflow-y-auto pr-1">
                    {history.map((msg, idx) => (
                      <div
                        key={`${msg.role}-${idx}`}
                        className={`flex flex-col gap-1 ${
                          msg.role === 'user' ? 'items-end' : 'items-start'
                        }`}
                      >
                        <span
                          className={`text-[11px] font-medium ${
                            msg.role === 'ai' ? 'text-[#4F46E5]' : 'text-[#52525B]'
                          }`}
                        >
                          {msg.role === 'ai' ? 'AI Interviewer (Sample)' : 'You'}
                        </span>
                        <p
                          className={`text-[13px] p-2.5 rounded-lg max-w-xl ${
                            msg.role === 'ai'
                              ? 'bg-[#F8F8FA] text-[#111827]'
                              : 'bg-[#EEF2FF] text-[#111827]'
                          }`}
                        >
                          {msg.text}
                        </p>
                      </div>
                    ))}
                    {isProcessing && (
                      <div className="py-2">
                        <Loader size="sm" label="Preparing next question..." />
                      </div>
                    )}
                  </div>

                  <form
                    onSubmit={handleSubmitAnswer}
                    className="pt-3 border-t border-[#E4E4E7] flex flex-col gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={answerInput}
                        disabled={isProcessing || isPaused}
                        onChange={(e) => {
                          setAnswerInput(e.target.value);
                          if (inputError) setInputError('');
                        }}
                        placeholder="Type your technical answer..."
                        className="flex-1 px-3 py-2 rounded-lg border border-[#E4E4E7] bg-[#F8F8FA] text-[13px] text-[#111827] focus:outline-none focus:bg-white focus:ring-2 focus:ring-[#4F46E5] disabled:opacity-60"
                      />
                      <Button type="submit" disabled={isProcessing || isPaused}>
                        Send
                      </Button>
                    </div>
                    {inputError && (
                      <p className="text-[12px] text-[#DC2626]">{inputError}</p>
                    )}
                  </form>
                </Card>
              </div>

              {/* Right: Webcam Preview & Timer */}
              <aside className="lg:col-span-4 flex flex-col gap-4">
                <div className="bg-[#111116] border border-[#27272A] rounded-xl aspect-video flex flex-col items-center justify-center relative overflow-hidden">
                  <div className="w-14 h-14 rounded-full bg-[#23232D] text-[#F4F4F5] flex items-center justify-center">
                    <span className="font-headline text-[18px] font-semibold">AM</span>
                  </div>
                  <span className="text-[11px] text-[#A1A1AA] mt-2">
                    {isCameraOn ? 'Camera Preview (Stage 3 WebRTC)' : 'Camera Off'}
                  </span>
                </div>

                <Card className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-medium text-[#52525B]">
                      Remaining Time
                    </span>
                    <span className="font-mono text-[22px] font-semibold text-[#111827] tabular-nums">
                      {formatTime(secondsLeft)}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-[#F4F4F6] overflow-hidden">
                    <div
                      className="h-full bg-[#4F46E5] rounded-full transition-all"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E4E4E7]">
                    <div>
                      <span className="text-[11px] text-[#52525B] block">Topic</span>
                      <span className="text-[13px] font-medium text-[#111827]">{topic}</span>
                    </div>
                    <div>
                      <span className="text-[11px] text-[#52525B] block">Difficulty</span>
                      <span className="text-[13px] font-medium text-[#111827]">
                        {difficulty}
                      </span>
                    </div>
                  </div>
                </Card>
              </aside>
            </div>

            {/* Bottom Controls Dock */}
            <Card padding="p-3" className="flex flex-wrap items-center justify-center gap-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsMuted((m) => !m)}
                className="gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {isMuted ? 'mic_off' : 'mic'}
                </span>
                <span>{isMuted ? 'Unmute' : 'Mute'}</span>
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsCameraOn((c) => !c)}
                className="gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {isCameraOn ? 'videocam' : 'videocam_off'}
                </span>
                <span>{isCameraOn ? 'Camera On' : 'Camera Off'}</span>
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setIsPaused((p) => !p)}
                className="gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {isPaused ? 'play_arrow' : 'pause'}
                </span>
                <span>{isPaused ? 'Resume' : 'Pause'}</span>
              </Button>
              <Button
                variant="danger"
                size="sm"
                onClick={() => setConfirmEndOpen(true)}
                className="gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  call_end
                </span>
                <span>End Interview</span>
              </Button>
            </Card>
          </section>
        )}

        {/* VIEW 3: COMPLETED */}
        {view === 'completed' && (
          <Card className="max-w-xl mx-auto text-center flex flex-col items-center gap-4 py-10">
            <span className="w-12 h-12 rounded-full bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center">
              <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                task_alt
              </span>
            </span>
            <h2 className="font-headline text-[22px] font-semibold text-[#111827]">
              Practice Session Ended
            </h2>
            <p className="text-[13px] text-[#52525B] max-w-md">
              You answered{' '}
              <strong className="text-[#111827]">
                {history.filter((m) => m.role === 'user').length}
              </strong>{' '}
              of {totalQuestions} sample questions in <strong>{topic}</strong> ({difficulty}).
              No score is generated yet because live Ollama evaluation is pending Stage 3.
            </p>
            <Button onClick={handleRestart}>Back to Setup</Button>
          </Card>
        )}
      </div>

      <Modal
        isOpen={confirmEndOpen}
        onClose={() => setConfirmEndOpen(false)}
        title="End Interview?"
        description="Are you sure you want to end this practice session early?"
        cancelLabel="Continue Session"
        confirmLabel="End Interview"
        confirmVariant="danger"
        onConfirm={handleEndInterview}
      >
        <p className="text-[13px] text-[#52525B]">
          Your submitted responses in this session will be shown in the summary screen. No AI
          score will be generated in Stage 2 preview mode.
        </p>
      </Modal>
    </MainLayout>
  );
}

