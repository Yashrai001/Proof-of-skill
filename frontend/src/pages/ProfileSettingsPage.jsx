import { useState } from 'react';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';

const INITIAL_PROFILE = {
  fullName: 'Aarav Mehta',
  email: 'aarav.mehta@iitb.ac.in',
  institution: 'IIT Bombay',
  graduationYear: '2026',
  shareSkillGraph: true,
  require2FA: true,
};

const CAREER_INTERESTS = [
  { label: 'Backend Engineering', active: true },
  { label: 'Distributed Systems', active: true },
  { label: 'AI Infrastructure', active: false },
];

const CONNECTED_PROFILES = [
  { name: 'GitHub', url: 'github.com/aaravmehta', status: 'Connected' },
  { name: 'LinkedIn', url: 'linkedin.com/in/aaravmehta', status: 'Connected' },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ProfileSettingsPage() {
  const [savedProfile, setSavedProfile] = useState(INITIAL_PROFILE);
  const [form, setForm] = useState(INITIAL_PROFILE);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const isDirty = JSON.stringify(form) !== JSON.stringify(savedProfile);

  const handleSave = () => {
    setNotice('');
    const nextErrors = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'University email is required.';
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.institution.trim()) nextErrors.institution = 'Institution is required.';
    if (!form.graduationYear.trim()) nextErrors.graduationYear = 'Graduation year is required.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSavedProfile(form);
    setNotice(
      'Changes saved locally for this preview. Backend persistence will be connected in Stage 3.'
    );
  };

  const handleCancel = () => {
    setForm(savedProfile);
    setErrors({});
    setNotice('Unsaved changes discarded.');
  };

  const handleCopyProofLink = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText('https://proofofskill.dev/u/aaravmehta').catch(() => {});
    }
    setNotice(
      'Sample public proof link copied. Live public profiles will be enabled in Stage 3.'
    );
  };

  return (
    <MainLayout userEmail={savedProfile.email}>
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
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#111827]">
              Profile &amp; Settings
            </h1>
            <p className="text-[14px] text-[#52525B]">
              Manage your verified candidate identity, academic credentials, and privacy controls.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isDirty && (
              <Button variant="secondary" onClick={handleCancel}>
                Cancel
              </Button>
            )}
            <Button onClick={handleSave} className="gap-1.5">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                save
              </span>
              <span>Save Profile</span>
            </Button>
          </div>
        </section>

        {/* Identity Summary Card */}
        <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#EEF2FF] text-[#312E81] flex items-center justify-center shrink-0">
              <span className="font-headline text-[18px] font-semibold">AM</span>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                  {savedProfile.fullName}
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] text-[11px] font-medium whitespace-nowrap">
                  14 Verified Skills
                </span>
              </div>
              <p className="text-[13px] text-[#52525B]">
                B.Tech Computer Science · {savedProfile.institution} (Class of{' '}
                {savedProfile.graduationYear})
              </p>
            </div>
          </div>
          <Button
            variant="secondary"
            onClick={handleCopyProofLink}
            className="whitespace-nowrap self-start sm:self-center"
          >
            Copy Public Proof Link
          </Button>
        </Card>

        {/* Settings Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Personal & Academic Details */}
          <Card className="flex flex-col gap-4">
            <h2 className="text-[15px] font-semibold text-[#111827]">
              Personal &amp; Academic Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Full Name"
                name="fullName"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                error={errors.fullName}
              />
              <Input
                label="University Email"
                name="email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                error={errors.email}
              />
              <Input
                label="Institution"
                name="institution"
                value={form.institution}
                onChange={(e) => setForm({ ...form, institution: e.target.value })}
                error={errors.institution}
              />
              <Input
                label="Graduation Year"
                name="graduationYear"
                value={form.graduationYear}
                onChange={(e) => setForm({ ...form, graduationYear: e.target.value })}
                error={errors.graduationYear}
                className="tabular-nums"
              />
            </div>

            <div className="flex flex-col gap-2 pt-3 border-t border-[#E4E4E7]">
              <span className="text-[12px] font-medium text-[#111827]">Career Interests</span>
              <div className="flex flex-wrap gap-1.5">
                {CAREER_INTERESTS.map((interest) => (
                  <span
                    key={interest.label}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium ${
                      interest.active
                        ? 'bg-[#EEF2FF] text-[#312E81]'
                        : 'bg-[#F4F4F6] text-[#52525B]'
                    }`}
                  >
                    {interest.label}
                  </span>
                ))}
              </div>
            </div>
          </Card>

          {/* Connected Profiles & Security/Privacy */}
          <div className="flex flex-col gap-4">
            <Card className="flex flex-col gap-4">
              <h2 className="text-[15px] font-semibold text-[#111827]">Connected Profiles</h2>
              <div className="flex flex-col gap-2">
                {CONNECTED_PROFILES.map((profile) => (
                  <div
                    key={profile.name}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-lg border border-[#E4E4E7] bg-[#F8F8FA]"
                  >
                    <div>
                      <div className="text-[13px] font-medium text-[#111827]">{profile.name}</div>
                      <div className="font-mono text-[12px] text-[#52525B]">{profile.url}</div>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#065F46] text-[11px] font-medium whitespace-nowrap">
                      {profile.status}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="flex flex-col gap-4">
              <h2 className="text-[15px] font-semibold text-[#111827]">
                Account, Security &amp; Privacy
              </h2>
              <div className="flex flex-col gap-2.5">
                <label className="flex items-center justify-between gap-4 cursor-pointer">
                  <span className="text-[13px] text-[#111827]">
                    Publicly share Verified Skill Graph with recruiters
                  </span>
                  <input
                    type="checkbox"
                    checked={form.shareSkillGraph}
                    onChange={(e) => setForm({ ...form, shareSkillGraph: e.target.checked })}
                    className="rounded border-[#E4E4E7] text-[#4F46E5] focus:ring-1 focus:ring-[#4F46E5]"
                  />
                </label>
                <label className="flex items-center justify-between gap-4 cursor-pointer">
                  <span className="text-[13px] text-[#111827]">
                    Require 2FA for assessment exports
                  </span>
                  <input
                    type="checkbox"
                    checked={form.require2FA}
                    onChange={(e) => setForm({ ...form, require2FA: e.target.checked })}
                    className="rounded border-[#E4E4E7] text-[#4F46E5] focus:ring-1 focus:ring-[#4F46E5]"
                  />
                </label>
              </div>
              <div className="pt-4 border-t border-[#E4E4E7] flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[13px] text-[#52525B]">
                  Permanently remove account &amp; evidence
                </span>
                <button
                  type="button"
                  onClick={() => setDeleteModalOpen(true)}
                  className="px-4 py-1.5 rounded-lg bg-[#FEF2F2] text-[#991B1B] text-[12px] font-medium hover:bg-[#DC2626] hover:text-white transition-colors cursor-pointer"
                >
                  Delete Account
                </button>
              </div>
            </Card>
          </div>
        </section>
      </div>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Delete Account"
        description="This action is not connected yet."
        cancelLabel="Close"
        confirmLabel="Understood"
        confirmVariant="danger"
        onConfirm={() => {
          setDeleteModalOpen(false);
          setNotice(
            'Account deletion is disabled in Stage 2 frontend preview. It will be implemented with Stage 3 backend APIs.'
          );
        }}
      >
        <p className="text-[13px] text-[#52525B]">
          Once the backend is connected, deleting your account will permanently remove your
          profile, resumes, assessments, and verified evidence.
        </p>
      </Modal>
    </MainLayout>
  );
}

