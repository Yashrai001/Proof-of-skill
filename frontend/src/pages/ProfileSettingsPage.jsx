import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ProfileSettingsPage() {
  const navigate = useNavigate();
  const { user, updateUser, logout } = useAuth();

  const [fullName, setFullName] = useState(user?.full_name || '');
  const [errors, setErrors] = useState({});
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [notice, setNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  useEffect(() => {
    if (user?.full_name !== undefined) {
      setFullName(user.full_name || '');
    }
  }, [user?.full_name]);

  const isDirty = fullName.trim() !== (user?.full_name || '').trim();
  const initials = (user?.full_name || user?.email || 'U')
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  const handleSave = async (e) => {
    if (e) e.preventDefault();
    if (isSaving) return;

    setNotice('');
    setErrorMsg('');
    const trimmed = fullName.trim();
    if (!trimmed) {
      setErrors({ fullName: 'Full name is required.' });
      return;
    }
    if (trimmed.length > 255) {
      setErrors({ fullName: 'Full name must be 255 characters or fewer.' });
      return;
    }

    setErrors({});
    setIsSaving(true);
    try {
      const updated = await api.patch('/auth/me', { full_name: trimmed });
      updateUser(updated);
      setFullName(updated.full_name);
      setNotice('Profile updated successfully.');
    } catch (err) {
      if (err.status === 401) {
        logout();
        navigate('/login', { replace: true });
        return;
      }
      if (err.status === 0) {
        setErrorMsg('Unable to reach the backend server. Please verify it is running.');
      } else {
        setErrorMsg(err.message || 'Failed to update profile. Please try again.');
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFullName(user?.full_name || '');
    setErrors({});
    setNotice('');
    setErrorMsg('');
  };

  const handleConfirmDelete = async () => {
    if (isDeleting) return;
    setErrorMsg('');
    setIsDeleting(true);
    try {
      await api.delete('/auth/me');
      logout();
      navigate('/login', { replace: true });
    } catch (err) {
      setDeleteModalOpen(false);
      if (err.status === 401) {
        logout();
        navigate('/login', { replace: true });
        return;
      }
      if (err.status === 0) {
        setErrorMsg('Unable to reach the backend server. Account was not deleted.');
      } else {
        setErrorMsg(err.message || 'Failed to delete account. Please try again.');
      }
    } finally {
      setIsDeleting(false);
    }
  };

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

        {notice && (
          <div className="flex items-center justify-between gap-4 p-3 rounded-lg bg-[#ECFDF5] border border-[#059669]/30 text-[13px] text-[#065F46]">
            <span>{notice}</span>
            <button
              type="button"
              onClick={() => setNotice('')}
              aria-label="Dismiss notice"
              className="text-[#065F46] hover:opacity-70 cursor-pointer font-medium"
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
              Manage your authenticated account details and security controls.
            </p>
          </div>
          <div className="flex items-center gap-2">
            {isDirty && (
              <Button variant="secondary" disabled={isSaving} onClick={handleCancel}>
                Cancel
              </Button>
            )}
            <Button disabled={isSaving || !isDirty} onClick={handleSave} className="gap-1.5">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                save
              </span>
              <span>{isSaving ? 'Saving...' : 'Save Profile'}</span>
            </Button>
          </div>
        </section>

        {/* Identity Summary Card */}
        <Card className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#EEF2FF] text-[#312E81] flex items-center justify-center shrink-0">
              <span className="font-headline text-[18px] font-semibold">{initials}</span>
            </div>
            <div className="flex flex-col gap-0.5">
              <h2 className="font-headline text-[18px] font-semibold text-[#111827]">
                {user?.full_name || 'Account'}
              </h2>
              <p className="text-[13px] text-[#52525B]">{user?.email}</p>
            </div>
          </div>
        </Card>

        {/* Settings Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
          {/* Personal Details */}
          <Card>
            <form onSubmit={handleSave} className="flex flex-col gap-4" noValidate>
              <h2 className="text-[15px] font-semibold text-[#111827]">Personal Details</h2>
              <Input
                label="Full Name"
                name="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                error={errors.fullName}
                required
              />
              <Input
                label="Email Address (Read-only)"
                name="email"
                type="email"
                value={user?.email || ''}
                disabled
              />
              <p className="text-[12px] text-[#71717A]">
                Education details, public proof links, connected OAuth profiles, and 2FA are
                not yet available and will be added in a future update.
              </p>
            </form>
          </Card>

          {/* Danger Zone */}
          <Card className="border-[#DC2626]/30 flex flex-col gap-4">
            <div>
              <h2 className="text-[15px] font-semibold text-[#991B1B]">Delete Account</h2>
              <p className="text-[13px] text-[#52525B] mt-1">
                Permanently delete your Proof-of-Skill account and all associated resumes,
                skills, and evidence. This action cannot be undone.
              </p>
            </div>
            <div className="self-start">
              <Button
                variant="danger"
                onClick={() => setDeleteModalOpen(true)}
                disabled={isDeleting}
              >
                Delete Account
              </Button>
            </div>
          </Card>
        </section>

        {/* Confirmation Modal */}
        <Modal
          isOpen={deleteModalOpen}
          onClose={() => !isDeleting && setDeleteModalOpen(false)}
          title="Confirm Account Deletion"
        >
          <div className="flex flex-col gap-4">
            <p className="text-[13px] text-[#52525B]">
              Are you sure you want to permanently delete{' '}
              <span className="font-semibold text-[#111827]">{user?.email}</span>? All of your
              resumes, extracted skills, and records will be permanently removed.
            </p>
            <div className="flex items-center justify-end gap-2">
              <Button
                variant="secondary"
                disabled={isDeleting}
                onClick={() => setDeleteModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                disabled={isDeleting}
                onClick={handleConfirmDelete}
              >
                {isDeleting ? 'Deleting...' : 'Yes, Delete Permanently'}
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </MainLayout>
  );
}
