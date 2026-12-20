import Button from './Button';

export default function ErrorState({
  title = 'Something went wrong',
  message = 'An unexpected error occurred. Please try again.',
  onRetry,
}) {
  return (
    <div className="bg-[#FEF2F2] border border-red-200 rounded-xl p-6 text-center">
      <h3 className="text-base font-semibold text-[#DC2626]">{title}</h3>
      <p className="mt-1 text-sm text-red-800 max-w-md mx-auto">{message}</p>
      {onRetry && (
        <div className="mt-4">
          <Button variant="danger" size="sm" onClick={onRetry}>
            Try Again
          </Button>
        </div>
      )}
    </div>
  );
}

