export default function Loader({ label = 'Loading...', size = 'md' }) {
  const sizes = {
    sm: 'h-4 w-4 border-2',
    md: 'h-6 w-6 border-2',
    lg: 'h-8 w-8 border-3',
  };

  return (
    <div className="flex items-center justify-center gap-2.5 text-sm text-zinc-500">
      <span
        className={`inline-block rounded-full border-zinc-200 border-t-[#4F46E5] animate-spin ${sizes[size] || sizes.md}`}
      />
      {label && <span>{label}</span>}
    </div>
  );
}

