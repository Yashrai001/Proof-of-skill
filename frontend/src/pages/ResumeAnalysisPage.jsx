import { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import StatusBadge from '../components/common/StatusBadge';
import Loader from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.pdf', '.docx'];

const STATUS_LABELS = {
  VERIFIED: 'Verified',
  PARTIALLY_VERIFIED: 'Partially Verified',
  UNVERIFIED: 'Unverified',
  SELF_REPORTED: 'Self-Reported',
  MISSING: 'Missing',
};

function formatFileSize(bytes) {
  if (!bytes && bytes !== 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default function ResumeAnalysisPage() {
  const fileInputRef = useRef(null);
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [selectedFile, setSelectedFile] = useState(null);
  const [savedResume, setSavedResume] = useState(null);
  const [isLoadingSaved, setIsLoadingSaved] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [stage, setStage] = useState(''); // '', 'uploading', 'extracting', 'parsing', 'done'
  const [extraction, setExtraction] = useState(null);
  const [parsed, setParsed] = useState(null);
  const [resumeId, setResumeId] = useState(null);

  const isProcessing = stage === 'uploading' || stage === 'extracting' || stage === 'parsing';

  const handleAuthError = useCallback(
    (err) => {
      if (err.status === 401) {
        logout();
        navigate('/login', { replace: true });
        return true;
      }
      return false;
    },
    [logout, navigate]
  );

  const loadSavedResume = useCallback(async () => {
    setIsLoadingSaved(true);
    try {
      const list = await api.get('/resumes');
      if (!Array.isArray(list) || list.length === 0) {
        return;
      }
      const latest = list[0];
      const detail = await api.get(`/resumes/${latest.id}`);
      setSavedResume(detail);
      setResumeId(detail.id);
      if (detail.parsed_data) {
        setParsed({
          resume_id: detail.id,
          filename: detail.original_filename || detail.title,
          file_type: detail.file_type,
          ...detail.parsed_data,
          warnings: detail.parsed_data.warnings || [],
        });
      }
    } catch (err) {
      if (handleAuthError(err)) return;
      if (err.status === 0) {
        setErrorMsg('Unable to reach the backend server to load your saved resume.');
      } else {
        setErrorMsg(err.message || 'Failed to load previously uploaded resume.');
      }
    } finally {
      setIsLoadingSaved(false);
    }
  }, [handleAuthError]);

  useEffect(() => {
    loadSavedResume();
  }, [loadSavedResume]);

  const validateAndSetFile = (file) => {
    setErrorMsg('');
    if (!file) return;

    const lower = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setErrorMsg('Unsupported file format. Please upload a PDF (.pdf) or DOCX (.docx) file.');
      return;
    }
    if (file.size === 0) {
      setErrorMsg('The selected file is empty. Please choose a valid PDF or DOCX resume.');
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setErrorMsg('File exceeds the 5 MB limit. Please select a smaller file.');
      return;
    }

    setSelectedFile(file);
    setExtraction(null);
    setParsed(null);
    setResumeId(null);
    setStage('');
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setErrorMsg('');
    setExtraction(null);
    setParsed(null);
    setResumeId(null);
    setStage('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    validateAndSetFile(file);
  };

  const handleProcessResume = async () => {
    if (!selectedFile || isProcessing) return;
    setErrorMsg('');
    setExtraction(null);
    setParsed(null);

    try {
      // Step 1: Upload actual file via multipart FormData
      setStage('uploading');
      const formData = new FormData();
      formData.append('file', selectedFile);
      const uploaded = await api.postFormData('/resumes/upload', formData);
      const newResumeId = uploaded.id;
      setResumeId(newResumeId);

      // Step 2: Extract text
      setStage('extracting');
      const extractData = await api.post(`/resumes/${newResumeId}/extract`);
      setExtraction(extractData);

      if (extractData.extraction_status === 'ocr_required') {
        setStage('');
        setErrorMsg(
          'This PDF appears to be scanned (no selectable text found). OCR is not yet supported.'
        );
        return;
      }

      // Step 3: Parse structured sections + persist skills
      setStage('parsing');
      const parseData = await api.post(`/resumes/${newResumeId}/parse`);
      setParsed(parseData);
      setSavedResume({
        id: newResumeId,
        original_filename: uploaded.original_filename || selectedFile.name,
        title: uploaded.title || selectedFile.name,
        file_type: uploaded.file_type,
        file_size_bytes: uploaded.file_size_bytes,
        upload_status: uploaded.upload_status,
        has_parsed_data: true,
      });
      setStage('done');
    } catch (err) {
      setStage('');
      if (handleAuthError(err)) return;
      if (err.status === 0) {
        setErrorMsg('Unable to reach the backend server. Please verify it is running and retry.');
      } else {
        setErrorMsg(err.message || 'Resume processing failed. Please try again.');
      }
    }
  };

  const personal = parsed?.personal_information || {};
  const hasPersonal = Object.values(personal).some((v) => Boolean(v));
  const education = parsed?.education || [];
  const experience = parsed?.experience || [];
  const projects = parsed?.projects || [];
  const certifications = parsed?.certifications || [];
  const skills = parsed?.skills || [];
  const warnings = parsed?.warnings || [];

  return (
    <MainLayout>
      <div className="flex flex-col gap-6">
        {errorMsg && (
          <div
            role="alert"
            className="flex items-center justify-between gap-4 p-3 rounded-lg bg-[#FEF2F2] border border-[#DC2626]/30 text-[13px] text-[#991B1B]"
          >
            <span>{errorMsg}</span>
            <button
              type="button"
              onClick={() => setErrorMsg('')}
              aria-label="Dismiss error"
              className="text-[#991B1B] hover:opacity-70 cursor-pointer font-medium"
            >
              &times;
            </button>
          </div>
        )}

        {/* Header */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1 max-w-2xl">
            <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827] text-balance">
              Turn Your Resume Into Verifiable Skills.
            </h1>
            <p className="text-[14px] text-[#52525B]">
              Upload a real PDF or DOCX resume to extract structured sections and persist skill
              claims to your account. Resume skills remain Unverified until proven.
            </p>
          </div>
          {parsed && (
            <div className="flex items-center gap-2">
              <Button variant="secondary" onClick={() => navigate('/skill-graph')}>
                View Skill Graph
              </Button>
              <Button onClick={() => navigate('/job-analyzer')}>Analyze Job Fit</Button>
            </div>
          )}
        </section>

        {/* Upload Dropzone */}
        <Card>
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-colors ${
              isDragging
                ? 'border-[#4F46E5] bg-[#EEF2FF]/60'
                : 'border-[#E4E4E7] bg-[#F8F8FA]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              className="hidden"
              onChange={(e) => validateAndSetFile(e.target.files?.[0])}
            />
            <span
              className="material-symbols-outlined text-[36px] text-[#4F46E5]"
              aria-hidden="true"
            >
              upload_file
            </span>
            <p className="text-[15px] font-medium text-[#111827] mt-2">
              Drag &amp; drop your resume here, or browse files
            </p>
            <p className="text-[12px] text-[#52525B] mt-1">
              PDF or DOCX only · Maximum 5 MB
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <Button
                type="button"
                variant="secondary"
                disabled={isProcessing}
                onClick={() => fileInputRef.current?.click()}
              >
                Choose File
              </Button>
              {selectedFile && (
                <Button
                  type="button"
                  disabled={isProcessing}
                  onClick={handleProcessResume}
                >
                  {isProcessing ? 'Processing...' : 'Upload & Analyze Resume'}
                </Button>
              )}
            </div>

            {selectedFile && (
              <div className="mt-4 inline-flex items-center gap-3 px-3 py-2 rounded-lg bg-white border border-[#E4E4E7] text-[13px] text-[#111827]">
                <span className="font-medium">{selectedFile.name}</span>
                <span className="text-[#52525B]">{formatFileSize(selectedFile.size)}</span>
                {!isProcessing && (
                  <button
                    type="button"
                    onClick={handleRemoveFile}
                    className="text-[#DC2626] hover:underline text-[12px] cursor-pointer"
                  >
                    Remove
                  </button>
                )}
              </div>
            )}
          </div>
        </Card>

        {/* Processing Status */}
        {isProcessing && (
          <Card className="bg-[#EEF2FF] border-[#4F46E5]/30">
            <Loader
              label={
                stage === 'uploading'
                  ? 'Uploading resume...'
                  : stage === 'extracting'
                  ? 'Extracting text from document...'
                  : 'Parsing sections and saving skill claims...'
              }
            />
          </Card>
        )}

        {/* Warnings */}
        {warnings.length > 0 && (
          <Card className="bg-[#FFFBEB] border-[#F59E0B]/30">
            <h2 className="text-[13px] font-semibold text-[#92400E] mb-1">Warnings</h2>
            <ul className="list-disc pl-5 text-[13px] text-[#92400E] space-y-0.5">
              {warnings.map((w, idx) => (
                <li key={idx}>{w}</li>
              ))}
            </ul>
          </Card>
        )}

        {/* Loading saved resume */}
        {isLoadingSaved && (
          <Card className="bg-[#EEF2FF] border-[#4F46E5]/30">
            <Loader label="Checking for previously uploaded resume..." />
          </Card>
        )}

        {/* Saved unparsed resume banner */}
        {!isLoadingSaved && !isProcessing && savedResume && !parsed && (
          <Card className="bg-[#F8F8FA] border-[#E4E4E7]">
            <p className="text-[13px] text-[#111827]">
              Saved resume found:{' '}
              <span className="font-semibold">
                {savedResume.original_filename || savedResume.title}
              </span>{' '}
              (not yet parsed).
            </p>
          </Card>
        )}

        {/* Empty State before analysis */}
        {!isLoadingSaved && !isProcessing && !parsed && (
          <Card>
            <EmptyState
              title="No parsed resume yet"
              description="Upload a PDF or DOCX resume and click Upload & Analyze Resume to extract real skills and structured information."
            />
          </Card>
        )}

        {/* Real Parsed Results */}
        {parsed && (
          <div className="flex flex-col gap-6">
            {/* Summary metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card padding="p-4">
                <p className="text-[11px] font-medium text-[#52525B]">Uploaded File</p>
                <p className="text-[14px] font-semibold text-[#111827] mt-1 truncate">
                  {parsed.filename}
                </p>
                {resumeId && (
                  <p className="text-[11px] text-[#71717A] font-mono mt-0.5 truncate">
                    ID: {resumeId}
                  </p>
                )}
              </Card>
              <Card padding="p-4">
                <p className="text-[11px] font-medium text-[#52525B]">Extracted Text</p>
                <p className="text-[14px] font-semibold text-[#111827] mt-1">
                  {extraction?.page_count ?? 1} page(s) · {extraction?.character_count ?? 0} chars
                </p>
              </Card>
              <Card padding="p-4">
                <p className="text-[11px] font-medium text-[#52525B]">Skills Identified</p>
                <p className="text-[14px] font-semibold text-[#111827] mt-1 tabular-nums">
                  {skills.length}
                </p>
              </Card>
            </div>

            {/* Technical Skills */}
            <Card>
              <div className="flex items-center justify-between gap-2 mb-3">
                <h2 className="text-[16px] font-semibold text-[#111827]">
                  Extracted Skill Claims
                </h2>
                <span className="text-[12px] text-[#52525B]">
                  Saved to your Skill Graph (never auto-verified)
                </span>
              </div>
              {skills.length === 0 ? (
                <p className="text-[13px] text-[#52525B]">
                  No recognizable technical skills were extracted from this resume.
                </p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {skills.map((skill) => (
                    <div
                      key={`${skill.name}-${skill.category}`}
                      className="p-3 rounded-lg border border-[#E4E4E7] bg-[#FAFAFC] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[#111827] truncate">
                          {skill.name}
                        </p>
                        <p className="text-[11px] text-[#52525B] truncate">
                          {skill.category || 'Uncategorized'}
                        </p>
                      </div>
                      <StatusBadge status={STATUS_LABELS[skill.status] || 'Unverified'} />
                    </div>
                  ))}
                </div>
              )}
            </Card>

            {/* Personal Information & Education */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card>
                <h2 className="text-[15px] font-semibold text-[#111827] mb-3">
                  Personal Information
                </h2>
                {!hasPersonal ? (
                  <p className="text-[13px] text-[#52525B]">No personal information extracted.</p>
                ) : (
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px]">
                    {Object.entries(personal)
                      .filter(([, val]) => Boolean(val))
                      .map(([key, val]) => (
                        <div key={key}>
                          <dt className="text-[11px] uppercase tracking-wider text-[#71717A]">
                            {key.replaceAll('_', ' ')}
                          </dt>
                          <dd className="text-[#111827] font-medium break-words">{val}</dd>
                        </div>
                      ))}
                  </dl>
                )}
              </Card>

              <Card>
                <h2 className="text-[15px] font-semibold text-[#111827] mb-3">Education</h2>
                {education.length === 0 ? (
                  <p className="text-[13px] text-[#52525B]">No education entries extracted.</p>
                ) : (
                  <ul className="space-y-3 text-[13px]">
                    {education.map((edu, idx) => (
                      <li key={idx} className="border-b border-[#E4E4E7] pb-2 last:border-b-0 last:pb-0">
                        <p className="font-semibold text-[#111827]">
                          {edu.degree || edu.institution || edu.raw_text}
                        </p>
                        {edu.institution && edu.degree && (
                          <p className="text-[#52525B]">{edu.institution}</p>
                        )}
                        {(edu.start_year || edu.end_year || edu.grade) && (
                          <p className="text-[12px] text-[#71717A]">
                            {[edu.start_year, edu.end_year].filter(Boolean).join(' – ')}
                            {edu.grade ? ` · ${edu.grade}` : ''}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </div>

            {/* Experience, Projects, Certifications */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              <Card>
                <h2 className="text-[15px] font-semibold text-[#111827] mb-3">Experience</h2>
                {experience.length === 0 ? (
                  <p className="text-[13px] text-[#52525B]">No experience entries extracted.</p>
                ) : (
                  <ul className="space-y-3 text-[13px]">
                    {experience.map((exp, idx) => (
                      <li key={idx} className="border-b border-[#E4E4E7] pb-2 last:border-b-0 last:pb-0">
                        <p className="font-semibold text-[#111827]">
                          {exp.job_title || exp.raw_text}
                        </p>
                        {exp.company && <p className="text-[#52525B]">{exp.company}</p>}
                        {exp.description && (
                          <p className="text-[12px] text-[#52525B] mt-1">{exp.description}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </Card>

              <Card>
                <h2 className="text-[15px] font-semibold text-[#111827] mb-3">Projects</h2>
                {projects.length === 0 ? (
                  <p className="text-[13px] text-[#52525B]">No projects extracted.</p>
                ) : (
                  <ul className="space-y-3 text-[13px]">
                    {projects.map((proj, idx) => (
                      <li key={idx} className="border-b border-[#E4E4E7] pb-2 last:border-b-0 last:pb-0">
                        <p className="font-semibold text-[#111827]">
                          {proj.name || proj.raw_text}
                        </p>
                        {proj.description && (
                          <p className="text-[12px] text-[#52525B] mt-1">{proj.description}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </Card>

              <Card>
                <h2 className="text-[15px] font-semibold text-[#111827] mb-3">Certifications</h2>
                {certifications.length === 0 ? (
                  <p className="text-[13px] text-[#52525B]">No certifications extracted.</p>
                ) : (
                  <ul className="space-y-3 text-[13px]">
                    {certifications.map((cert, idx) => (
                      <li key={idx} className="border-b border-[#E4E4E7] pb-2 last:border-b-0 last:pb-0">
                        <p className="font-semibold text-[#111827]">
                          {cert.name || cert.raw_text}
                        </p>
                        {cert.issuer && <p className="text-[#52525B]">{cert.issuer}</p>}
                        {cert.issue_date && (
                          <p className="text-[12px] text-[#71717A]">{cert.issue_date}</p>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}
