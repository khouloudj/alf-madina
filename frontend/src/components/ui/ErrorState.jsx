export default function ErrorState({ onRetry }) {
  return (
    <div role="alert" className="px-6 py-24 text-center">
      <p>Something went wrong. Please try again.</p>
      {onRetry && <button onClick={onRetry} className="mt-4 min-h-[44px] rounded-full border border-brass px-6 text-brass hover:bg-brass/10">Try again</button>}
    </div>
  );
}
