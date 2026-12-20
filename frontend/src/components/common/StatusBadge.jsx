const STATUS_STYLES = {
  'Self-Reported': 'bg-zinc-100 text-zinc-700 border-zinc-200',
  Unverified: 'bg-zinc-100 text-zinc-600 border-zinc-200',
  'Partially Verified': 'bg-[#FFFBEB] text-[#B45309] border-amber-200',
  Verified: 'bg-[#ECFDF5] text-[#059669] border-emerald-200',
  Missing: 'bg-[#FEF2F2] text-[#DC2626] border-red-200',
};

export default function StatusBadge({ status = 'Unverified', className = '' }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Unverified;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${style} ${className}`}
    >
      {status}
    </span>
  );
}

