import StatusBadge from '../components/common/StatusBadge';

const HOW_IT_WORKS_STEPS = [
  {
    icon: 'upload_file',
    iconBg: 'bg-[#EEF2FF] text-[#312E81]',
    title: 'Upload Your Resume',
    description:
      'Import your PDF or DOCX to extract projects, coursework, and claimed skills.',
  },
  {
    icon: 'hub',
    iconBg: 'bg-[#EEF2FF] text-[#312E81]',
    title: 'Discover Your Skills',
    description:
      'Inspect your Skill and Claim Graph to see which claims lack verification.',
  },
  {
    icon: 'terminal',
    iconBg: 'bg-[#EEF2FF] text-[#312E81]',
    title: 'Prove Your Abilities',
    description:
      'Complete AI voice interviews, Coding Arena tasks, and live Code Defenses.',
  },
  {
    icon: 'verified',
    iconBg: 'bg-[#ECFDF5] text-[#065F46]',
    title: 'Build Your Verified Profile',
    description:
      'Update your resume in Resume Studio with assessment-backed evidence.',
  },
];

const CORE_FEATURES = [
  {
    icon: 'mic',
    iconColor: 'text-[#4F46E5]',
    title: 'AI Technical Interviews',
    description:
      'Adaptive voice and text interviews across C++, Python, Java, OS, DBMS, and DSA with live transcription.',
  },
  {
    icon: 'verified_user',
    iconColor: 'text-[#059669]',
    title: 'Skill Verification',
    description:
      'Every skill carries a transparent confidence score and distinguishes missing proof from low scores.',
  },
  {
    icon: 'code',
    iconColor: 'text-[#4F46E5]',
    title: 'Interactive Coding Arena',
    description:
      'Browser-based Monaco-style IDE supporting C++, Python, and Java with real test-case telemetry.',
  },
  {
    icon: 'shield',
    iconColor: 'text-[#4F46E5]',
    title: 'Code Defense',
    description:
      'Defend your submitted code against targeted AI follow-up questions and live modification prompts.',
  },
  {
    icon: 'hub',
    iconColor: 'text-[#4F46E5]',
    title: 'Skill Intelligence Graph',
    description:
      'Interactive dependency graph linking projects, resume claims, job requirements, and evidence.',
  },
  {
    icon: 'edit_document',
    iconColor: 'text-[#4F46E5]',
    title: 'Evidence-Based Resume Studio',
    description:
      'Side-by-side AI resume refinement that tags every bullet as Assessment Supported or Needs Proof.',
  },
];

const VERIFICATION_STAGES = [
  {
    step: '1. Unverified',
    label: 'Resume Claim',
    containerClass: 'bg-[#F4F4F6] border-[#E4E4E7]',
    stepClass: 'text-[#52525B]',
    labelClass: 'text-[#111827]',
  },
  {
    step: '2. Assessment',
    label: 'Interview & Code',
    containerClass: 'bg-[#EEF2FF] border-[#4F46E5]/30',
    stepClass: 'text-[#312E81]',
    labelClass: 'text-[#312E81]',
  },
  {
    step: '3. Evidence',
    label: 'Code Defense',
    containerClass: 'bg-[#FFFBEB] border-[#B45309]',
    stepClass: 'text-[#92400E]',
    labelClass: 'text-[#92400E]',
  },
  {
    step: '4. Verified',
    label: '91% Confidence',
    containerClass: 'bg-[#ECFDF5] border-[#059669]',
    stepClass: 'text-[#065F46]',
    labelClass: 'text-[#065F46]',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFC] text-[#111827] antialiased">
      {/* A. Navigation Bar */}
      <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E4E4E7]">
        <div className="max-w-[1280px] mx-auto h-full px-4 lg:px-8 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-lg bg-[#4F46E5] text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                verified_user
              </span>
            </span>
            <span className="font-semibold text-[15px] text-[#111827] tracking-tight">
              Proof-of-Skill
            </span>
          </a>

          <nav aria-label="Marketing navigation" className="hidden md:flex items-center gap-6">
            <a
              href="#how-it-works"
              className="text-[13px] font-medium text-[#52525B] hover:text-[#111827] transition-colors"
            >
              How It Works
            </a>
            <a
              href="#features"
              className="text-[13px] font-medium text-[#52525B] hover:text-[#111827] transition-colors"
            >
              Features
            </a>
            <a
              href="#verification"
              className="text-[13px] font-medium text-[#52525B] hover:text-[#111827] transition-colors"
            >
              Verification
            </a>
            <a
              href="#coding-preview"
              className="text-[13px] font-medium text-[#52525B] hover:text-[#111827] transition-colors"
            >
              Coding Arena
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#get-started"
              className="px-4 py-2 rounded-lg text-[13px] font-medium text-[#111827] hover:bg-[#F4F4F6] transition-colors"
            >
              Sign In
            </a>
            <a
              href="#get-started"
              className="px-4 py-2 rounded-lg bg-[#4F46E5] text-white text-[13px] font-medium hover:bg-[#6366F1] transition-colors"
            >
              Get Started
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* B. Hero Section */}
        <section className="max-w-[1280px] mx-auto px-4 lg:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-1.5 self-start px-2.5 py-1 rounded-full bg-[#EEF2FF] text-[#312E81]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5]" aria-hidden="true" />
              <span className="text-[12px] font-medium">
                AI Career Intelligence &amp; Skill Verification
              </span>
            </div>

            <h1 className="text-[32px] leading-[38px] md:text-[48px] md:leading-[56px] font-bold tracking-[-0.75px] md:tracking-[-1.2px] text-[#111827] text-balance">
              Don&apos;t Just Claim Skills. Prove Them.
            </h1>

            <p className="text-[14px] leading-[21px] text-[#52525B] max-w-xl">
              Go beyond traditional resumes. Demonstrate your technical abilities through
              AI-powered interviews, practical coding challenges, and evidence-based skill
              verification.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href="#get-started"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#4F46E5] text-white text-[13px] font-medium hover:bg-[#6366F1] transition-colors"
              >
                <span>Get Started</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-white text-[#111827] border border-[#E4E4E7] text-[13px] font-medium hover:bg-[#F8F8FA] transition-colors"
              >
                <span>Explore Platform</span>
              </a>
            </div>

            <p className="text-[12px] font-medium text-[#52525B]">
              Your skills should be demonstrated, not just mentioned.
            </p>
          </div>

          {/* Product Dashboard Preview Card */}
          <div className="lg:col-span-6">
            <div className="bg-white border border-[#E4E4E7] rounded-2xl shadow-md overflow-hidden">
              {/* Window Chrome */}
              <div className="px-4 py-2 bg-[#F8F8FA] border-b border-[#E4E4E7] flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E4E4E7]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E4E4E7]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#E4E4E7]" />
                </div>
                <span className="font-mono text-[12px] font-medium text-[#52525B]">
                  app.proofofskill.dev/overview
                </span>
                <span className="text-[11px] font-medium text-[#065F46] bg-[#ECFDF5] px-2 py-0.5 rounded-full">
                  Live Preview
                </span>
              </div>

              <div className="p-6 flex flex-col gap-4">
                {/* Mini KPI Row */}
                <div className="grid grid-cols-3 gap-2">
                  <div className="p-2.5 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7]">
                    <span className="text-[11px] font-medium text-[#52525B] block">
                      Verified Skills
                    </span>
                    <span className="text-[18px] sm:text-[22px] font-semibold text-[#111827] tabular-nums">
                      14 / 24
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7]">
                    <span className="text-[11px] font-medium text-[#52525B] block">
                      Confidence
                    </span>
                    <span className="text-[18px] sm:text-[22px] font-semibold text-[#4F46E5] tabular-nums">
                      78%
                    </span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7]">
                    <span className="text-[11px] font-medium text-[#52525B] block">
                      Code Defenses
                    </span>
                    <span className="text-[18px] sm:text-[22px] font-semibold text-[#065F46] tabular-nums">
                      91% avg
                    </span>
                  </div>
                </div>

                {/* Mini Skill Graph Preview */}
                <div className="p-4 rounded-lg border border-[#E4E4E7] bg-[#F8F8FA]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[12px] font-medium text-[#111827]">
                      Mini Skill &amp; Claim Graph
                    </span>
                    <span className="text-[11px] font-medium text-[#52525B]">
                      3 evidence links
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 items-center">
                    <div className="p-1.5 rounded-lg bg-white border border-[#4F46E5] text-center">
                      <span className="text-[11px] font-medium text-[#111827] block">
                        Raft KV Store
                      </span>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <div className="p-1.5 rounded-lg bg-[#ECFDF5] border border-[#059669] text-center">
                        <span className="text-[11px] font-medium text-[#065F46] block">
                          C++20 · Verified
                        </span>
                      </div>
                      <div className="p-1.5 rounded-lg bg-[#FFFBEB] border border-[#B45309] text-center">
                        <span className="text-[11px] font-medium text-[#92400E] block">
                          SQL · Partial
                        </span>
                      </div>
                    </div>
                    <div className="p-1.5 rounded-lg bg-white border border-[#E4E4E7] text-center">
                      <span className="text-[11px] font-medium text-[#111827] block">
                        Code Defense #4
                      </span>
                    </div>
                  </div>
                </div>

                {/* Assessment Card Preview */}
                <div className="p-3 rounded-lg border border-[#E4E4E7] bg-white flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-lg bg-[#ECFDF5] text-[#065F46] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        verified
                      </span>
                    </span>
                    <div>
                      <p className="text-[13px] font-medium text-[#111827]">
                        Python Async &amp; FastAPI
                      </p>
                      <p className="text-[11px] font-medium text-[#52525B]">
                        AI Technical Interview · 88%
                      </p>
                    </div>
                  </div>
                  <StatusBadge status="Verified" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* C. How It Works (4 Steps) */}
        <section id="how-it-works" className="bg-white border-y border-[#E4E4E7] py-12">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 flex flex-col gap-8">
            <div className="max-w-2xl">
              <h2 className="text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
                How Proof-of-Skill Works
              </h2>
              <p className="text-[14px] leading-[21px] text-[#52525B] mt-1">
                A structured workflow that turns unverified resume bullet points into defensible
                technical proof.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <article
                  key={step.title}
                  className="p-6 rounded-xl bg-[#F8F8FA] border border-[#E4E4E7] flex flex-col gap-2"
                >
                  <span
                    className={`w-9 h-9 rounded-lg flex items-center justify-center ${step.iconBg}`}
                  >
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {step.icon}
                    </span>
                  </span>
                  <h3 className="text-[15px] font-semibold text-[#111827] mt-1">{step.title}</h3>
                  <p className="text-[13px] leading-[19px] text-[#52525B]">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* D. Core Features (6 Cards) */}
        <section
          id="features"
          className="max-w-[1280px] mx-auto px-4 lg:px-8 py-12 flex flex-col gap-8"
        >
          <div className="max-w-2xl">
            <h2 className="text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
              Built for Real Technical Evaluation
            </h2>
            <p className="text-[14px] leading-[21px] text-[#52525B] mt-1">
              Six integrated modules designed to measure actual engineering depth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CORE_FEATURES.map((feature) => (
              <article
                key={feature.title}
                className="bg-white border border-[#E4E4E7] rounded-xl p-6 shadow-xs flex flex-col gap-2"
              >
                <span
                  className={`material-symbols-outlined text-[22px] ${feature.iconColor}`}
                  aria-hidden="true"
                >
                  {feature.icon}
                </span>
                <h3 className="text-[15px] font-semibold text-[#111827]">{feature.title}</h3>
                <p className="text-[13px] leading-[19px] text-[#52525B]">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* E. Skill Verification Progression */}
        <section id="verification" className="bg-white border-y border-[#E4E4E7] py-12">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 flex flex-col gap-6">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
                From Claimed to Verified
              </h2>
              <p className="text-[14px] leading-[21px] text-[#52525B] mt-1">
                Every skill follows a transparent, evidence-backed verification pipeline.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
              {VERIFICATION_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className={`p-4 rounded-xl border text-center ${stage.containerClass}`}
                >
                  <span className={`text-[12px] font-medium ${stage.stepClass}`}>{stage.step}</span>
                  <p className={`text-[15px] font-semibold mt-1 ${stage.labelClass}`}>
                    {stage.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* F. Product Previews (AI Interview & Coding Arena) */}
        <section
          id="coding-preview"
          className="max-w-[1280px] mx-auto px-4 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          {/* AI Interview Preview */}
          <article className="bg-white border border-[#E4E4E7] rounded-xl p-6 shadow-xs flex flex-col gap-4">
            <header className="flex items-center justify-between gap-4">
              <div>
                <span className="text-[12px] font-medium text-[#4F46E5]">
                  AI Technical Interview
                </span>
                <h3 className="text-[18px] font-semibold text-[#111827]">
                  Real-Time Technical Follow-Ups
                </h3>
              </div>
              <span className="font-mono text-[12px] font-medium text-[#52525B] tabular-nums">
                14:22
              </span>
            </header>

            <div className="p-4 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7] flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-[#4F46E5] text-white flex items-center justify-center">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    graphic_eq
                  </span>
                </span>
                <span className="text-[12px] font-medium text-[#111827]">
                  AI Interviewer · Speaking
                </span>
              </div>
              <p className="text-[13px] leading-[19px] text-[#111827]">
                &ldquo;In your FastAPI service, how did you prevent event-loop blocking when calling
                synchronous database drivers?&rdquo;
              </p>
            </div>
          </article>

          {/* Coding Arena Preview */}
          <article className="bg-[#111116] border border-[#27272A] rounded-xl p-6 shadow-xs flex flex-col gap-4">
            <header className="flex items-center justify-between gap-4">
              <div>
                <span className="text-[12px] font-medium text-[#818CF8]">Coding Arena</span>
                <h3 className="text-[18px] font-semibold text-[#F4F4F5]">
                  Monaco-Style Multi-Language IDE
                </h3>
              </div>
              <span className="font-mono text-[12px] font-medium text-[#065F46] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full whitespace-nowrap">
                14/14 Passed
              </span>
            </header>

            <pre className="p-4 rounded-lg bg-[#09090D] border border-[#27272A] font-mono text-[12px] leading-[18px] text-[#F4F4F5] overflow-x-auto">
              <code>{`vector<int> shortestPath(int n, vector<vector<int>>& edges) {
  priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;
  // O((V + E) log V) verified in 42ms
}`}</code>
            </pre>
          </article>
        </section>

        {/* G. Final CTA */}
        <section id="get-started" className="bg-white border-t border-[#E4E4E7] py-12">
          <div className="max-w-[1280px] mx-auto px-4 lg:px-8 text-center flex flex-col items-center gap-4">
            <h2 className="text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827] text-balance">
              Stop Guessing Your Skills. Start Proving Them.
            </h2>
            <p className="text-[14px] leading-[21px] text-[#52525B] max-w-lg">
              Create your Proof-of-Skill profile and turn every technical claim into verifiable
              evidence.
            </p>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#4F46E5] text-white text-[13px] font-medium hover:bg-[#6366F1] transition-colors"
            >
              <span>Get Started Free</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        </section>
      </main>

      {/* H. Footer */}
      <footer className="bg-white border-t border-[#E4E4E7] py-6">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#52525B]">
          <span>&copy; 2026 Proof-of-Skill. Built for evidence-based engineering careers.</span>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-[#111827] transition-colors">
              Privacy
            </a>
            <a href="#terms" className="hover:text-[#111827] transition-colors">
              Terms
            </a>
            <a href="#docs" className="hover:text-[#111827] transition-colors">
              Documentation
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

