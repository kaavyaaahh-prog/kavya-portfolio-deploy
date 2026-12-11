import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface IntroGateProps {
  onEnter: () => void;
}

export function IntroGate({ onEnter }: IntroGateProps) {
  return (
    <motion.section
      aria-label="Welcome screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -28 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex min-h-screen flex-col justify-between overflow-y-auto px-6 py-8 sm:px-10 sm:py-10"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      {/* Subtle animated architectural grid & soft midnight-blue gradient */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="intro-grid-bg absolute inset-0 opacity-80" />
        <div
          className="intro-glow-orb absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{
            background: 'var(--accent-glow)',
          }}
        />
      </div>

      {/* Top minimal mark */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
        <span
          className="font-display text-sm font-semibold tracking-wider"
          style={{ color: 'var(--text-secondary)' }}
        >
          {PERSONAL_INFO.fullName}
        </span>
        <button
          type="button"
          onClick={onEnter}
          className="text-xs font-medium tracking-wide transition-colors hover:underline"
          style={{ color: 'var(--text-muted)' }}
        >
          Skip intro
        </button>
      </div>

      {/* Center Welcome Typography */}
      <div className="relative z-10 mx-auto my-auto flex w-full max-w-4xl flex-col items-start py-12">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="font-display mb-4 text-xs font-semibold tracking-[0.22em] uppercase sm:text-sm"
          style={{ color: 'var(--accent-cyan)' }}
        >
          WELCOME TO MY DIGITAL SPACE.
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.14 }}
          className="font-display mb-6 text-4xl font-bold tracking-tight text-balance sm:text-6xl md:text-7xl"
          style={{ color: 'var(--text-primary)' }}
        >
          Hello, I&apos;m {PERSONAL_INFO.fullName}
          <span style={{ color: 'var(--accent-primary)' }}>.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22 }}
          className="mb-10 max-w-2xl text-base leading-relaxed sm:text-lg"
          style={{ color: 'var(--text-muted)' }}
        >
          Computer and Communication Engineering student building practical
          software across Artificial Intelligence, full-stack web development,
          and pre-deployment security tooling.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4"
        >
          <button
            type="button"
            onClick={onEnter}
            className="font-display group inline-flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-200 hover:-translate-y-0.5 sm:text-base"
            style={{
              backgroundColor: 'var(--accent-primary)',
              color: 'var(--text-on-accent)',
              boxShadow: '0 12px 30px rgba(77, 141, 255, 0.28)',
            }}
          >
            <span>ENTER PORTFOLIO</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </motion.div>
      </div>

      {/* Bottom subtle animated scroll indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between">
        <button
          type="button"
          onClick={onEnter}
          className="inline-flex cursor-pointer items-center gap-2.5 text-xs font-medium tracking-wider uppercase transition-opacity hover:opacity-100"
          style={{ color: 'var(--text-muted)' }}
        >
          <span className="animate-scroll-cue inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)]">
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>Scroll or click to enter</span>
        </button>

        <span
          className="hidden text-xs sm:inline"
          style={{ color: 'var(--text-muted)' }}
        >
          {PERSONAL_INFO.location}
        </span>
      </div>
    </motion.section>
  );
}
