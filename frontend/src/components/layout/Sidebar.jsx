import { NavLink } from 'react-router-dom';

const NAV_ITEMS = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Resume Analysis', to: '/resumes' },
  { label: 'Job Analyzer', to: '/job-analyzer' },
  { label: 'Skill Graph', to: '/skill-graph' },
  { label: 'AI Interview', to: '/interview' },
  { label: 'Coding Arena', to: '/arena' },
  { label: 'Assessment Reports', to: '/reports' },
  { label: 'Resume Studio', to: '/resume-studio' },
  { label: 'Profile & Settings', to: '/settings' },
];

export default function Sidebar({ isOpen = true, onClose }) {
  return (
    <aside
      className={`${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-40 w-60 bg-white border-r border-zinc-200 flex flex-col transition-transform duration-200`}
    >
      <div className="p-4 flex-1 overflow-y-auto">
        <p className="px-3 mb-2 text-xs font-medium uppercase tracking-wider text-zinc-400">
          Workspace
        </p>
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EEF2FF] text-[#4F46E5]'
                    : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
}

