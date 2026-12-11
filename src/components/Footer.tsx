import { PERSONAL_INFO } from '../data/portfolioData';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t py-10"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-end sm:px-6">
        <div>
          <p
            className="font-display text-lg font-bold tracking-tight"
            style={{ color: 'var(--text-primary)' }}
          >
            {PERSONAL_INFO.fullName}
          </p>
          <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
            {PERSONAL_INFO.role} · {PERSONAL_INFO.location}
          </p>
          <p className="mt-1.5 text-xs" style={{ color: 'var(--accent-cyan)' }}>
            Building Ideas. Exploring Technology. Creating Impact.
          </p>
        </div>

        <div className="flex flex-col items-start gap-2.5 sm:items-end">
          <nav
            aria-label="Footer profile links"
            className="flex flex-wrap items-center gap-5 text-sm font-medium"
            style={{ color: 'var(--text-secondary)' }}
          >
            <a
              href={PERSONAL_INFO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent-primary)]"
            >
              LinkedIn
            </a>
            <a
              href={PERSONAL_INFO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent-primary)]"
            >
              GitHub
            </a>
            <a
              href={PERSONAL_INFO.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[var(--accent-primary)]"
            >
              LeetCode
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="transition-colors hover:text-[var(--accent-primary)]"
            >
              Email
            </a>
          </nav>

          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            &copy; {currentYear} {PERSONAL_INFO.fullName}. Crafted with React,
            TypeScript &amp; CSS.
          </p>
        </div>
      </div>
    </footer>
  );
}
