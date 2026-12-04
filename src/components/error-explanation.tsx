import { errorGuides } from '@/lib/errors/catalog';

export function ErrorExplanation({ code, requestId }: { code?: string; requestId?: string }) {
  if (!code) return null;
  const guide = errorGuides[code];
  if (!guide) return requestId ? <p className="mt-1 text-[11px] muted">Reference: {requestId}</p> : null;
  return (
    <details className="mt-2 rounded-md border p-2 text-xs" style={{ borderColor: 'var(--line)', background: 'var(--panel)' }}>
      <summary className="cursor-pointer font-semibold">Troubleshooting guide · {guide.title}</summary>
      <p className="mt-2 muted">{guide.explanation}</p>
      <ul className="mt-2 list-disc space-y-1 pl-4">{guide.checks.map(item => <li key={item}>{item}</li>)}</ul>
      <p className="mt-2 muted">{guide.retryable ? 'You can retry after checking these items.' : 'Correct the configuration before retrying.'}{requestId ? ` Reference: ${requestId}` : ''}</p>
    </details>
  );
}
