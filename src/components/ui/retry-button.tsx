export function RetryButton({ onRetry }: { onRetry: () => void }) {
  return (
    <button
      type="button"
      onClick={onRetry}
      className="h-7.5 border border-dark-border px-2.5 text-label text-white uppercase transition-colors hover:border-white"
    >
      Try again
    </button>
  );
}
