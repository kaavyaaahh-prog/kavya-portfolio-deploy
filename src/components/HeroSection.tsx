import { ArrowRight, Code2, Github, Linkedin, Upload, User } from 'lucide-react';
import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

export function HeroSection() {
  const [imageSrc, setImageSrc] = useState<string>(PERSONAL_INFO.profileImagePath);
  const [imageMissing, setImageMissing] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleLocalFilePreview = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageSrc(reader.result);
        setImageMissing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b pt-14 pb-16 sm:pt-20 sm:pb-24"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:gap-12">
        {/* LEFT COLUMN */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p
            className="font-display mb-2.5 text-sm font-medium tracking-wide sm:text-base"
            style={{ color: 'var(--accent-cyan)' }}
          >
            Hello, I&apos;m
          </p>

          <h1
            className="font-display mb-3 text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl lg:text-[4.25rem]"
            style={{ color: 'var(--text-primary)' }}
          >
            {PERSONAL_INFO.fullName}
            <span style={{ color: 'var(--accent-primary)' }}>.</span>
          </h1>

          <p
            className="mb-5 text-base font-medium sm:text-lg"
            style={{ color: 'var(--text-secondary)' }}
          >
            {PERSONAL_INFO.role}
            <span className="mx-2 opacity-50" aria-hidden="true">
              ·
            </span>
            <span style={{ color: 'var(--text-muted)' }}>{PERSONAL_INFO.location}</span>
          </p>

          <h2
            className="font-display mb-5 max-w-2xl text-xl font-semibold leading-snug tracking-tight text-balance sm:text-2xl lg:text-[1.75rem]"
            style={{ color: 'var(--text-primary)' }}
          >
            {PERSONAL_INFO.headline}
          </h2>

          <p
            className="mb-8 max-w-xl text-base leading-relaxed sm:text-[1.0625rem]"
            style={{ color: 'var(--text-muted)' }}
          >
            {PERSONAL_INFO.intro}
          </p>

          {/* Primary CTAs */}
          <div className="mb-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="font-display inline-flex min-h-[46px] items-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: 'var(--text-on-accent)',
              }}
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="font-display inline-flex min-h-[46px] items-center gap-2 rounded-xl border px-6 py-3 text-sm font-semibold whitespace-nowrap transition-colors duration-150 hover:border-[var(--accent-primary)]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              Let&apos;s Connect
            </a>
          </div>

          {/* Social Links: LinkedIn, GitHub, LeetCode */}
          <div className="flex flex-wrap items-center gap-3" aria-label="Coding and social profiles">
            <a
              href={PERSONAL_INFO.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kavya M on LinkedIn"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors duration-150 hover:border-[var(--accent-border)]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <Linkedin className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PERSONAL_INFO.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kavya M on GitHub"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors duration-150 hover:border-[var(--accent-border)]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <Github className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PERSONAL_INFO.links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Kavya M on LeetCode"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors duration-150 hover:border-[var(--accent-border)]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              <Code2 className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} aria-hidden="true" />
              <span>LeetCode</span>
            </a>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Rectangular Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <figure
            className="w-full max-w-[390px] rounded-xl border p-3 transition-shadow duration-300"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--accent-border)',
              boxShadow: 'var(--shadow-portrait)',
            }}
          >
            <div
              className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {!imageMissing ? (
                <img
                  src={imageSrc}
                  alt="Professional portrait of Kavya M, Computer and Communication Engineering Student"
                  onError={() => setImageMissing(true)}
                  onLoad={(e) => {
                    if (e.currentTarget.naturalWidth === 0) {
                      setImageMissing(true);
                    }
                  }}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                  <div
                    className="font-display flex h-16 w-16 items-center justify-center rounded-xl border text-2xl font-bold"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    KM
                  </div>
                  <User
                    className="h-8 w-8"
                    style={{ color: 'var(--text-muted)' }}
                    aria-hidden="true"
                  />
                  <p
                    className="font-display text-base font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {PERSONAL_INFO.fullName}
                  </p>
                  <p className="max-w-[26ch] text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    Portrait path reserved at{' '}
                    <code className="font-mono-num" style={{ color: 'var(--accent-cyan)' }}>
                      public/images/kavya-profile.jpg
                    </code>
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleLocalFilePreview}
                    className="hidden"
                    aria-label="Preview local portrait image"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="mt-1 inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[var(--accent-primary)]"
                    style={{
                      backgroundColor: 'var(--bg-canvas)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Preview Local Photo</span>
                  </button>
                </div>
              )}
            </div>

            <figcaption
              className="flex items-center justify-between px-1 pt-3 pb-1 text-xs"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="font-medium" style={{ color: 'var(--text-secondary)' }}>
                {PERSONAL_INFO.fullName}
              </span>
              <span>B.E. CCE · 2025–2029</span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
    </section>
  );
}
