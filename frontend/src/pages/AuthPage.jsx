import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Dropdown from '../components/common/Dropdown';
import StatusBadge from '../components/common/StatusBadge';

const GRAD_YEARS = [
  { value: '2026', label: '2026' },
  { value: '2027', label: '2027' },
  { value: '2028', label: '2028' },
  { value: '2025', label: '2025' },
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, isLoading, login, register } = useAuth();
  const isLogin = location.pathname !== '/register';

  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Login form state
  const [loginData, setLoginData] = useState({
    email: '',
    password: '',
    remember: false,
  });
  const [loginErrors, setLoginErrors] = useState({});

  // Register form state
  const [registerData, setRegisterData] = useState({
    fullName: '',
    email: '',
    password: '',
    college: '',
    degree: '',
    graduationYear: '2026',
  });
  const [registerErrors, setRegisterErrors] = useState({});

  const switchMode = (mode) => {
    setNotice('');
    setErrorMsg('');
    setLoginErrors({});
    setRegisterErrors({});
    navigate(mode === 'register' ? '/register' : '/login');
  };

  if (!isLoading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setNotice('');
    setErrorMsg('');
    const errors = {};
    if (!loginData.email.trim()) {
      errors.email = 'Email is required.';
    } else if (!EMAIL_REGEX.test(loginData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!loginData.password) {
      errors.password = 'Password is required.';
    }
    setLoginErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);
    try {
      await login(loginData.email.trim().toLowerCase(), loginData.password);
      const destination = location.state?.from?.pathname || '/dashboard';
      navigate(destination, { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Unable to sign in. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setNotice('');
    setErrorMsg('');
    const errors = {};
    if (!registerData.fullName.trim()) errors.fullName = 'Full name is required.';
    if (!registerData.email.trim()) {
      errors.email = 'Email is required.';
    } else if (!EMAIL_REGEX.test(registerData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!registerData.password) {
      errors.password = 'Password is required.';
    } else if (registerData.password.length < 8) {
      errors.password = 'Password must be at least 8 characters.';
    }
    setRegisterErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setIsSubmitting(true);
    try {
      await register({
        full_name: registerData.fullName.trim(),
        email: registerData.email.trim().toLowerCase(),
        password: registerData.password,
      });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Unable to create account. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-[#FAFAFC] text-[#111827] antialiased">
      {/* Left Branding & Product Illustration Panel */}
      <section className="hidden lg:flex lg:col-span-5 bg-[#111116] text-[#F4F4F5] p-8 flex-col justify-between border-r border-[#27272A]">
        <Link to="/" className="flex items-center gap-2 self-start">
          <span className="w-8 h-8 rounded-lg bg-[#4F46E5] text-white flex items-center justify-center">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              verified_user
            </span>
          </span>
          <span className="font-headline font-semibold text-[15px] text-[#F4F4F5]">
            Proof-of-Skill
          </span>
        </Link>

        <div className="flex flex-col gap-6 max-w-md">
          <h1 className="font-headline text-[28px] leading-[36px] font-semibold tracking-[-0.5px] text-[#F4F4F5] text-balance">
            Don&apos;t Just Claim Skills. Prove Them.
          </h1>
          <p className="text-[14px] leading-[21px] text-[#A1A1AA]">
            Build an evidence-backed engineering profile through AI technical interviews, live
            coding challenges, and code defense.
          </p>

          {/* Sample Verified Credential Card */}
          <div className="p-6 rounded-xl bg-[#1C1C24] border border-[#27272A] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-[#A1A1AA]">
                Sample Verified Credential
              </span>
              <StatusBadge status="Verified" />
            </div>
            <div>
              <p className="text-[15px] font-semibold text-[#F4F4F5]">
                C++20 &amp; Memory Management
              </p>
              <p className="font-mono text-[12px] text-[#A1A1AA] mt-1 tabular-nums">
                Code Defense #4 · 91% Confidence
              </p>
            </div>
          </div>
        </div>

        <p className="text-[12px] font-medium text-[#A1A1AA]">
          Your skills should be demonstrated, not just mentioned.
        </p>
      </section>

      {/* Right Form Panel */}
      <main className="lg:col-span-7 flex flex-col justify-center items-center p-6 sm:p-8 bg-[#FAFAFC]">
        <div className="w-full max-w-md flex flex-col gap-6">
          {/* Mobile Brand Header */}
          <Link to="/" className="flex lg:hidden items-center gap-2 self-start">
            <span className="w-8 h-8 rounded-lg bg-[#4F46E5] text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                verified_user
              </span>
            </span>
            <span className="font-headline font-semibold text-[15px] text-[#111827]">
              Proof-of-Skill
            </span>
          </Link>

          {/* Auth Mode Switcher */}
          <div
            role="tablist"
            aria-label="Authentication mode"
            className="grid grid-cols-2 p-1 rounded-lg bg-[#F4F4F6] border border-[#E4E4E7]"
          >
            <button
              role="tab"
              aria-selected={isLogin}
              type="button"
              onClick={() => switchMode('login')}
              className={`py-1.5 rounded-md text-[13px] font-medium transition-colors cursor-pointer ${
                isLogin
                  ? 'bg-white text-[#111827] shadow-xs'
                  : 'text-[#52525B] hover:text-[#111827]'
              }`}
            >
              Sign In
            </button>
            <button
              role="tab"
              aria-selected={!isLogin}
              type="button"
              onClick={() => switchMode('register')}
              className={`py-1.5 rounded-md text-[13px] font-medium transition-colors cursor-pointer ${
                !isLogin
                  ? 'bg-white text-[#111827] shadow-xs'
                  : 'text-[#52525B] hover:text-[#111827]'
              }`}
            >
              Create Account
            </button>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-3 rounded-lg bg-[#FEF2F2] border border-[#DC2626]/30 text-[13px] text-[#991B1B]"
            >
              {errorMsg}
            </div>
          )}

          {notice && (
            <div className="p-3 rounded-lg bg-[#EEF2FF] border border-[#4F46E5]/30 text-[13px] text-[#312E81]">
              {notice}
            </div>
          )}

          {/* Login Form */}
          {isLogin ? (
            <form
              onSubmit={handleLoginSubmit}
              className="bg-white border border-[#E4E4E7] rounded-xl p-6 shadow-xs flex flex-col gap-4"
              noValidate
            >
              <div>
                <h2 className="font-headline text-[22px] leading-[28px] font-semibold tracking-[-0.3px] text-[#111827]">
                  Welcome back
                </h2>
                <p className="text-[13px] text-[#52525B] mt-1">
                  Sign in to access your Skill Graph and assessments.
                </p>
              </div>

              <Input
                label="Email"
                name="email"
                type="email"
                placeholder="aarav.mehta@iitb.ac.in"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                error={loginErrors.email}
                required
              />

              <div className="relative">
                <Input
                  label="Password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  error={loginErrors.password}
                  className="pr-10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-[34px] text-[#52525B] hover:text-[#111827] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={loginData.remember}
                    onChange={(e) => setLoginData({ ...loginData, remember: e.target.checked })}
                    className="rounded border-[#E4E4E7] text-[#4F46E5] focus:ring-[#4F46E5]"
                  />
                  <span className="text-[13px] text-[#52525B]">Remember me</span>
                </label>
                <a
                  href="#forgot-password"
                  onClick={(e) => {
                    e.preventDefault();
                    setNotice('Password reset will be available once backend auth is connected.');
                  }}
                  className="text-[12px] font-medium text-[#4F46E5] hover:underline"
                >
                  Forgot password?
                </a>
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? 'Signing In...' : 'Sign In'}
              </Button>

              <p className="text-center text-[13px] text-[#52525B]">
                New to Proof-of-Skill?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('register')}
                  className="text-[#4F46E5] font-medium hover:underline cursor-pointer"
                >
                  Register
                </button>
              </p>
            </form>
          ) : (
            /* Registration Form */
            <form
              onSubmit={handleRegisterSubmit}
              className="bg-white border border-[#E4E4E7] rounded-xl p-6 shadow-xs flex flex-col gap-4"
              noValidate
            >
              <div>
                <h2 className="font-headline text-[22px] leading-[28px] font-semibold tracking-[-0.3px] text-[#111827]">
                  Create your account
                </h2>
                <p className="text-[13px] text-[#52525B] mt-1">
                  Start verifying your technical skills with AI-powered assessments.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Input
                    label="Full Name"
                    name="fullName"
                    type="text"
                    placeholder="Aarav Mehta"
                    value={registerData.fullName}
                    onChange={(e) =>
                      setRegisterData({ ...registerData, fullName: e.target.value })
                    }
                    error={registerErrors.fullName}
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <Input
                    label="Email"
                    name="regEmail"
                    type="email"
                    placeholder="aarav.mehta@iitb.ac.in"
                    value={registerData.email}
                    onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                    error={registerErrors.email}
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <Input
                    label="Password"
                    name="regPassword"
                    type="password"
                    placeholder="Minimum 8 characters"
                    value={registerData.password}
                    onChange={(e) =>
                      setRegisterData({ ...registerData, password: e.target.value })
                    }
                    error={registerErrors.password}
                    required
                  />
                </div>
                <div className="sm:col-span-2">
                  <Input
                    label="College / University (Optional)"
                    name="college"
                    type="text"
                    placeholder="IIT Bombay"
                    value={registerData.college}
                    onChange={(e) =>
                      setRegisterData({ ...registerData, college: e.target.value })
                    }
                    error={registerErrors.college}
                  />
                </div>
                <Input
                  label="Degree (Optional)"
                  name="degree"
                  type="text"
                  placeholder="B.Tech CS"
                  value={registerData.degree}
                  onChange={(e) => setRegisterData({ ...registerData, degree: e.target.value })}
                  error={registerErrors.degree}
                />
                <Dropdown
                  label="Graduation Year (Optional)"
                  name="graduationYear"
                  options={GRAD_YEARS}
                  value={registerData.graduationYear}
                  onChange={(e) =>
                    setRegisterData({ ...registerData, graduationYear: e.target.value })
                  }
                />
                <p className="sm:col-span-2 text-[11px] text-[#52525B]">
                  Education details are optional and are not saved to your account yet. They will
                  be supported in a future profile update.
                </p>
              </div>

              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? 'Creating Account...' : 'Create Account'}
              </Button>

              <p className="text-center text-[13px] text-[#52525B]">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchMode('login')}
                  className="text-[#4F46E5] font-medium hover:underline cursor-pointer"
                >
                  Sign In
                </button>
              </p>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}

