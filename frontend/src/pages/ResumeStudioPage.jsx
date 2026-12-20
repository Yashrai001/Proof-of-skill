import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import {
  RESUME_PROFILE_HEADER,
  INITIAL_STUDIO_ITEMS,
} from '../data/resumeStudioMockData';

export default function ResumeStudioPage() {
  const navigate = useNavigate();
  const [items, setItems] = useState(INITIAL_STUDIO_ITEMS);
  const [showPreview, setShowPreview] = useState(false);
  const [notice, setNotice] = useState('');

  const updateDecision = (id, decision) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, decision } : item))
    );
    setNotice('');
  };

  const handleSave = () => {
    setNotice(
      'Resume Studio selections saved locally in this browser session. Cloud persistence & PDF export will be connected in Stage 3.'
    );
  };

  const previewBullets = items
    .filter((item) => item.decision !== 'removed')
    .map((item) => ({
      id: item.id,
      title: item.title,
      text:
        item.decision === 'accepted' && !item.isUnsupported
          ? item.suggestedText
          : item.originalText,
      tag: item.decision === 'accepted' ? 'Updated' : item.originalBadge,
    }));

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

        {/* Header & Controls */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
                Resume Studio
              </h1>
              <span className="px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#52525B] border border-[#E4E4E7] text-[11px] font-medium">
                Demonstration data
              </span>
            </div>
            <p className="text-[14px] text-[#52525B]">
              Evidence-backed resume refinement. Every suggested rewrite is tagged with its
              verification status — no live AI or PDF export yet (Stage 3).
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Button
              variant="secondary"
              onClick={() => setShowPreview((p) => !p)}
              className="gap-1.5"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {showPreview ? 'compare' : 'visibility'}
              </span>
              <span>{showPreview ? 'Back to Diff View' : 'Live Resume Preview'}</span>
            </Button>
            <Button onClick={handleSave} className="gap-1.5">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                save
              </span>
              <span>Save Changes</span>
            </Button>
          </div>
        </section>

        {/* 2-Column Diff View */}
        {!showPreview ? (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* Left Column: Original Resume */}
            <Card className="flex flex-col gap-4">
              <header className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                <h2 className="text-[15px] font-semibold text-[#111827]">
                  Original Resume (v2.1)
                </h2>
                <span className="text-[11px] font-medium text-[#52525B]">Uploaded PDF (Demo)</span>
              </header>

              <div className="flex flex-col gap-3">
                {items.map((item) => (
                  <div
                    key={`orig-${item.id}`}
                    className="p-4 rounded-lg bg-[#F8F8FA] border border-[#E4E4E7] flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[12px] font-medium text-[#111827]">{item.title}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap ${item.originalBadgeClass}`}
                      >
                        {item.originalBadge}
                      </span>
                    </div>
                    <p className="text-[13px] text-[#52525B]">
                      {item.strikethroughOriginal ? (
                        <span className="bg-[#FEF2F2] text-[#991B1B] line-through px-1 rounded-sm">
                          {item.originalText}
                        </span>
                      ) : (
                        item.originalText
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Right Column: Sample Suggestions */}
            <Card className="flex flex-col gap-4">
              <header className="flex items-center justify-between border-b border-[#E4E4E7] pb-3">
                <h2 className="text-[15px] font-semibold text-[#111827]">
                  Evidence-Grounded Suggestions (Sample)
                </h2>
                <span className="text-[11px] font-medium text-[#4F46E5]">
                  {items.length} suggestions
                </span>
              </header>

              <div className="flex flex-col gap-3">
                {items.map((item) => (
                  <div
                    key={`sug-${item.id}`}
                    className="p-4 rounded-lg border border-[#E4E4E7] bg-white flex flex-col gap-2"
                  >
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <span className="text-[12px] font-medium text-[#111827]">{item.title}</span>
                      <div className="flex items-center gap-1.5">
                        {item.decision !== 'pending' && (
                          <span className="px-2 py-0.5 rounded-full bg-[#F4F4F6] text-[#111827] text-[10px] font-medium uppercase">
                            {item.decision}
                          </span>
                        )}
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap ${item.suggestionBadgeClass}`}
                        >
                          {item.suggestionBadge}
                        </span>
                      </div>
                    </div>

                    <p className="text-[13px] text-[#111827]">
                      {!item.isUnsupported ? (
                        <span className="bg-[#ECFDF5] text-[#065F46] px-1 rounded-sm">
                          {item.suggestedText}
                        </span>
                      ) : (
                        <span className="text-[#52525B]">{item.suggestedText}</span>
                      )}
                    </p>

                    <div className="flex items-center gap-2 pt-1 flex-wrap">
                      {!item.isUnsupported ? (
                        <>
                          <button
                            type="button"
                            onClick={() => updateDecision(item.id, 'accepted')}
                            className="px-2.5 py-1 rounded bg-[#4F46E5] text-white text-[11px] font-medium hover:bg-[#6366F1] cursor-pointer"
                          >
                            Accept
                          </button>
                          <button
                            type="button"
                            onClick={() => updateDecision(item.id, 'rejected')}
                            className="px-2.5 py-1 rounded bg-white border border-[#E4E4E7] text-[#111827] text-[11px] font-medium hover:bg-[#F4F4F6] cursor-pointer"
                          >
                            Reject
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => updateDecision(item.id, 'removed')}
                            className="px-2.5 py-1 rounded bg-white border border-[#E4E4E7] text-[#111827] text-[11px] font-medium hover:bg-[#F4F4F6] cursor-pointer"
                          >
                            Remove Claim
                          </button>
                          <button
                            type="button"
                            onClick={() => navigate('/interview')}
                            className="px-2.5 py-1 rounded bg-[#EEF2FF] text-[#312E81] text-[11px] font-medium hover:bg-[#4F46E5] hover:text-white transition-colors cursor-pointer"
                          >
                            Schedule Verification
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </section>
        ) : (
          /* Clean Live Resume Preview */
          <Card padding="p-8" className="max-w-3xl mx-auto w-full flex flex-col gap-5">
            <header className="border-b border-[#E4E4E7] pb-4 flex flex-col gap-1">
              <h2 className="font-headline text-[22px] font-semibold text-[#111827]">
                {RESUME_PROFILE_HEADER.fullName}
              </h2>
              <p className="text-[13px] text-[#52525B]">{RESUME_PROFILE_HEADER.subtitle}</p>
            </header>

            <div className="flex flex-col gap-3">
              <h3 className="text-[13px] font-semibold text-[#111827] uppercase tracking-wider">
                Technical Experience &amp; Projects (Preview)
              </h3>
              {previewBullets.length === 0 ? (
                <p className="text-[13px] text-[#52525B]">No items remaining in preview.</p>
              ) : (
                previewBullets.map((b) => (
                  <div key={b.id} className="text-[13px] text-[#111827]">
                    <span className="font-medium">{b.title}:</span>{' '}
                    <span className="text-[#52525B]">{b.text}</span>
                  </div>
                ))
              )}
            </div>
          </Card>
        )}
      </div>
    </MainLayout>
  );
}

