import { Link } from 'react-router-dom';

export default function Navbar({ onMenuToggle, userEmail }) {
  return (
    <header className="h-14 bg-white border-b border-zinc-200 px-4 lg:px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        {onMenuToggle && (
          <button
            type="button"
            onClick={onMenuToggle}
            aria-label="Toggle navigation"
            className="lg:hidden p-1.5 rounded-md text-zinc-600 hover:bg-zinc-100 cursor-pointer"
          >
            ☰
          </button>
        )}
        <Link to="/dashboard" className="font-semibold text-zinc-900 tracking-tight">
          Proof-of-Skill
        </Link>
      </div>

      <div className="flex items-center gap-4 text-sm">
        {userEmail && <span className="text-zinc-500 hidden sm:inline">{userEmail}</span>}
        <Link
          to="/settings"
          className="px-3 py-1.5 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-50"
        >
          Settings
        </Link>
      </div>
    </header>
  );
}

