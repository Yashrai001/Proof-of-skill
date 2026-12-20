export default function Input({
  label,
  id,
  error,
  helperText,
  className = '',
  ...props
}) {
  const inputId = id || props.name;

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-zinc-800 mb-1.5"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full px-3 py-2 text-sm bg-white border rounded-lg text-zinc-900 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent transition-colors ${
          error ? 'border-[#DC2626]' : 'border-zinc-200'
        } ${className}`}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-[#DC2626]">{error}</p>}
      {!error && helperText && (
        <p className="mt-1 text-xs text-zinc-500">{helperText}</p>
      )}
    </div>
  );
}

