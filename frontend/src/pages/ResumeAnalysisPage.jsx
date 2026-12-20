import { useRef, useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import StatusBadge from '../components/common/StatusBadge';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import {
  SAMPLE_RESUME_FILE,
  INITIAL_EXTRACTED_RESUME,
  EXTRACTED_SKILLS_SAMPLE,
  IMPROVEMENT_SUGGESTIONS,
} from '../data/resumeMockData';

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.docx'];

function formatFileSize(bytes) {
  if (!bytes && bytes !== 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ResumeAnalysisPage() {
  const fileInputRef = useRef(null);
  const [activeTab, setActiveTab] = useState('upload');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [notice, setNotice] = useState('');
  const [extracted, setExtracted] = useState(INITIAL_EXTRACTED_RESUME);

  const validateAndLoadFile = (file) => {
    setUploadError('');
    setNotice('');
    if (!file) return;

    const lower = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setUploadError('Unsupported file format. Please upload a PDF (.pdf) or DOCX (.docx) file.');
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setUploadError('File exceeds the 10 MB limit. Please select a smaller file.');
      return;
    }

    setSelectedFile({
      name: file.name,
      sizeLabel: formatFileSize(file.size),
      isSample: false,
    });
    setActiveTab('review');
    setNotice(
      'File selected locally in the browser. Backend upload & AI parsing will be connected in Stage 3.'
    );
  };

  const handleLoadSample = () => {
    setUploadError('');
    setSelectedFile({ ...SAMPLE_RESUME_FILE, isSample: true });
    setExtracted(INITIAL_EXTRACTED_RESUME);
    setActiveTab('review');
    setNotice('Loaded demonstration resume data for preview.');
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadError('');
    setNotice('');
    setActiveTab('upload');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    validateAndLoadFile(file);
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setNotice('');
    setTimeout(() => {
      setIsAnalyzing(false);
      setActiveTab('analysis');
      setNotice(
        'Showing sample skill analysis. Live Ollama AI extraction will be connected in Stage 3. Resume skills are never marked Verified without assessment evidence.'
      );
    }, 600);
  };

  return (
    <MainLayout userEmail={extracted.email}>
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

        {/* Page Header & Workflow Step Switcher */}
        <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="flex flex-col gap-1 max-w-2xl">
            <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827] text-balance">
              Turn Your Resume Into Verifiable Skills.
            </h1>
            <p className="text-[14px] text-[#52525B]">
              Upload your PDF or DOCX resume to extract structured experience, review parsed
              claims, and identify technical skills that need proof.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Resume workflow state"
            className="inline-flex items-center p-1 rounded-lg bg-[#F4F4F6] border border-[#E4E4E7] self-start lg:self-auto"
          >
            {[
              { id: 'upload', label: '1. Upload' },
              { id: 'review', label: '2. Extracted Review' },
              { id: 'analysis', label: '3. Skill Analysis' },
            ].map((tab) => (
              <button
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-md text-[12px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-white text-[#111827] shadow-xs'
                    : 'text-[#52525B] hover:text-[#111827]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* STATE 1: Upload */}
        {activeTab === 'upload' && (
          <section className="flex flex-col gap-6">
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`bg-white border-2 border-dashed rounded-2xl p-8 lg:p-12 flex flex-col items-center justify-center text-center gap-4 transition-colors ${
                isDragging ? 'border-[#4F46E5] bg-[#EEF2FF]/40' : 'border-[#E4E4E7]'
              }`}
            >
              <div className="w-12 h-12 rounded-xl bg-[#EEF2FF] text-[#312E81] flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
                  upload_file
                </span>
              </div>

              <div className="flex flex-col gap-1 max-w-md">
                <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                  Drag and drop your resume here
                </h2>
                <p className="text-[13px] text-[#52525B]">
                  We parse your projects, technical stack, and experience locally before running
                  skill verification.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(e) => validateAndLoadFile(e.target.files?.[0])}
                  className="sr-only"
                />
                <Button onClick={() => fileInputRef.current?.click()} className="gap-1.5">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    folder_open
                  </span>
                  <span>Browse Files</span>
                </Button>
                <Button variant="secondary" onClick={handleLoadSample}>
                  Load Sample Resume
                </Button>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-[12px] text-[#52525B]">
                <span className="inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#059669]" aria-hidden="true">
                    check_circle
                  </span>
                  <span>PDF (.pdf)</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-[#059669]" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Word (.docx)</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    straighten
                  </span>
                  <span>Max file size 10 MB</span>
                </span>
              </div>

              {uploadError && (
                <div
                  role="alert"
                  className="mt-2 px-4 py-2 rounded-lg bg-[#FEF2F2] text-[#991B1B] border border-red-200 flex items-center gap-2 text-[13px]"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    error
                  </span>
                  <span>{uploadError}</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  icon: 'document_scanner',
                  title: 'Structured Extraction',
                  desc: 'Parses education, projects, experience, and claimed technical skills for review.',
                },
                {
                  icon: 'fact_check',
                  title: 'Claim Verification Audit',
                  desc: 'Flags unsupported resume claims and maps them to coding or interview challenges.',
                },
                {
                  icon: 'hub',
                  title: 'Skill Graph Sync',
                  desc: 'Links extracted projects and skills directly into your Skill and Claim Graph.',
                },
              ].map((item) => (
                <Card key={item.title} className="flex items-start gap-4">
                  <span className="w-8 h-8 rounded-lg bg-[#F4F4F6] text-[#111827] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                      {item.icon}
                    </span>
                  </span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-[#111827]">{item.title}</h3>
                    <p className="text-[13px] text-[#52525B] mt-1">{item.desc}</p>
                  </div>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* STATE 2: Extracted Review */}
        {activeTab === 'review' && (
          <section className="flex flex-col gap-6">
            {!selectedFile ? (
              <EmptyState
                title="No resume selected"
                description="Upload a PDF/DOCX resume or load the sample resume to review extracted sections."
                actionLabel="Go to Upload"
                onAction={() => setActiveTab('upload')}
              />
            ) : (
              <>
                <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-lg bg-[#EEF2FF] text-[#312E81] flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                        picture_as_pdf
                      </span>
                    </span>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[15px] font-semibold text-[#111827]">
                          {selectedFile.name}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] text-[11px] font-medium">
                          {selectedFile.isSample ? 'Sample' : 'Selected'}
                        </span>
                      </div>
                      <p className="text-[13px] text-[#52525B] tabular-nums">
                        {selectedFile.sizeLabel} · Edit any field before analysis
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Button variant="secondary" onClick={handleRemoveFile}>
                      Remove / Replace
                    </Button>
                    <Button onClick={handleAnalyze} disabled={isAnalyzing} className="gap-1.5">
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                        auto_awesome
                      </span>
                      <span>{isAnalyzing ? 'Analyzing...' : 'Analyze My Resume'}</span>
                    </Button>
                  </div>
                </Card>

                {isAnalyzing && (
                  <Card className="bg-[#EEF2FF] border-[#4F46E5]/30">
                    <Loader label="Running sample skill extraction and claim audit..." />
                  </Card>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <Card className="flex flex-col gap-4">
                    <h2 className="text-[15px] font-semibold text-[#111827]">
                      Personal &amp; Education
                    </h2>
                    <Input
                      label="Full Name"
                      value={extracted.fullName}
                      onChange={(e) => setExtracted({ ...extracted, fullName: e.target.value })}
                    />
                    <Input
                      label="Email"
                      value={extracted.email}
                      onChange={(e) => setExtracted({ ...extracted, email: e.target.value })}
                    />
                    <Input
                      label="Education"
                      value={extracted.education}
                      onChange={(e) => setExtracted({ ...extracted, education: e.target.value })}
                    />
                    <Input
                      label="Certifications"
                      value={extracted.certifications}
                      onChange={(e) =>
                        setExtracted({ ...extracted, certifications: e.target.value })
                      }
                    />
                  </Card>

                  <Card className="flex flex-col gap-4">
                    <h2 className="text-[15px] font-semibold text-[#111827]">
                      Experience &amp; Projects
                    </h2>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[13px] font-medium text-[#111827]">Experience</label>
                      <textarea
                        rows={4}
                        value={extracted.experience}
                        onChange={(e) =>
                          setExtracted({ ...extracted, experience: e.target.value })
                        }
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-[13px] font-medium text-[#111827]">Projects</label>
                      <textarea
                        rows={4}
                        value={extracted.projects}
                        onChange={(e) => setExtracted({ ...extracted, projects: e.target.value })}
                        className="w-full px-3 py-2 text-sm bg-white border border-[#E4E4E7] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                      />
                    </div>
                  </Card>
                </div>
              </>
            )}
          </section>
        )}

        {/* STATE 3: Skill Analysis */}
        {activeTab === 'analysis' && (
          <section className="flex flex-col gap-6">
            <Card className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div>
                  <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                    Extracted Skill Claims (Sample)
                  </h2>
                  <p className="text-[13px] text-[#52525B]">
                    Resume skills are always tagged as Unverified or Self-Reported until backed by
                    assessment evidence.
                  </p>
                </div>
                <StatusBadge status="Unverified" />
              </div>

              <div className="divide-y divide-[#E4E4E7]">
                {EXTRACTED_SKILLS_SAMPLE.map((skill) => (
                  <div
                    key={skill.name}
                    className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <p className="text-[14px] font-medium text-[#111827]">{skill.name}</p>
                      <p className="text-[12px] text-[#52525B]">
                        {skill.category} · {skill.note}
                      </p>
                    </div>
                    <StatusBadge status={skill.status} />
                  </div>
                ))}
              </div>
            </Card>

            <Card className="flex flex-col gap-3">
              <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                Improvement Suggestions
              </h2>
              <ul className="list-disc pl-5 flex flex-col gap-2 text-[13px] text-[#52525B]">
                {IMPROVEMENT_SUGGESTIONS.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </Card>
          </section>
        )}
      </div>
    </MainLayout>
  );
}

