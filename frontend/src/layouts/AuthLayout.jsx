import { Link } from 'react-router-dom';

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="min-h-screen bg-[#FAFAFC] flex flex-col justify-center items-center p-4">
      <div className="mb-6 text-center">
        <Link to="/" className="text-xl font-semibold tracking-tight text-zinc-900">
          Proof-of-Skill
        </Link>
        {title && <h1 className="mt-3 text-2xl font-semibold text-zinc-900">{title}</h1>}
        {subtitle && <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>}
      </div>
      <div className="w-full max-w-md bg-white border border-zinc-200 rounded-xl p-6 sm:p-8">
        {children}
      </div>
    </div>
  );
}

