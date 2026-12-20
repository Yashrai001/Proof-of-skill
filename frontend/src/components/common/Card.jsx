export default function Card({ children, className = '', padding = 'p-6' }) {
  return (
    <div
      className={`bg-white border border-zinc-200 rounded-xl ${padding} ${className}`}
    >
      {children}
    </div>
  );
}

