import { ArrowLeft } from 'lucide-react';

interface NotFoundViewProps {
  onReturnHome: () => void;
}

export function NotFoundView({ onReturnHome }: NotFoundViewProps) {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <p
        className="font-mono-num mb-3 text-sm font-semibold tracking-widest uppercase"
        style={{ color: 'var(--accent-cyan)' }}
      >
        404 · Page Not Found
      </p>
      <h1
        className="font-display mb-4 text-3xl font-bold tracking-tight sm:text-5xl"
        style={{ color: 'var(--text-primary)' }}
      >
        This route does not exist.
      </h1>
      <p
        className="mb-8 max-w-md text-base"
        style={{ color: 'var(--text-muted)' }}
      >
        The page or section you requested could not be found. Return to the main
        portfolio to explore Kavya M&apos;s work and experience.
      </p>
      <button
        type="button"
        onClick={onReturnHome}
        className="font-display inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-0.5"
        style={{
          backgroundColor: 'var(--accent-primary)',
          color: 'var(--text-on-accent)',
        }}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return to Portfolio</span>
      </button>
    </main>
  );
}
