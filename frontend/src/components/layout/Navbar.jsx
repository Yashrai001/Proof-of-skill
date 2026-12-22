import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar({ onMenuToggle, userEmail }) {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const displayIdentity = user?.email || user?.full_name || userEmail;

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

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

      <div className="flex items-center gap-3 text-sm">
        {displayIdentity && (
          <span className="text-zinc-500 hidden sm:inline">{displayIdentity}</span>
        )}
        <Link
          to="/settings"
          className="px-3 py-1.5 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-50"
        >
          Settings
        </Link>
        {isAuthenticated && (
          <button
            type="button"
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-50 cursor-pointer"
          >
            Logout
          </button>
        )}
      </div>
    </header>
  );
}
