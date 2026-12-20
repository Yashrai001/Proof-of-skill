import { BrowserRouter, Routes, Route } from 'react-router-dom';

function PlaceholderHome() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAFAFC] text-[#111827] p-6">
      <div className="max-w-md w-full bg-white border border-zinc-200 rounded-xl p-8 text-center shadow-xs">
        <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-[#EEF2FF] text-[#4F46E5] mb-4">
          Stage 2 Setup Complete
        </span>
        <h1 className="text-2xl font-semibold tracking-tight mb-2">Proof-of-Skill</h1>
        <p className="text-sm text-zinc-600">
          Don&apos;t Just Claim Skills. Prove Them.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PlaceholderHome />} />
      </Routes>
    </BrowserRouter>
  );
}
