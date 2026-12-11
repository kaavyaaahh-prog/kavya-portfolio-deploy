import { ArrowUpRight, Code2, Github, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';
import { CODING_PROFILES } from '../data/portfolioData';

const PLATFORM_ICONS = {
  GitHub: Github,
  LeetCode: Code2,
  LinkedIn: Linkedin,
};

export function CodingProfilesSection() {
  return (
    <section
      id="profiles"
      className="border-b py-20 sm:py-24"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="mb-12 max-w-2xl"
        >
          <p
            className="font-display mb-2.5 text-xs font-semibold tracking-[0.18em] uppercase"
            style={{ color: 'var(--accent-primary)' }}
          >
            Coding Profiles
          </p>
          <h2
            className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Where I Build, Practice &amp; Connect
          </h2>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-3">
          {CODING_PROFILES.map((profile, idx) => {
            const Icon = PLATFORM_ICONS[profile.platform];
            return (
              <motion.a
                key={profile.id}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="group flex flex-col justify-between rounded-xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)]"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: 'var(--text-muted)' }}
                      aria-hidden="true"
                    />
                  </div>

                  <h3
                    className="font-display text-xl font-bold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {profile.platform}
                  </h3>
                  <p
                    className="font-mono-num mt-0.5 mb-3 text-xs font-medium"
                    style={{ color: 'var(--accent-cyan)' }}
                  >
                    {profile.handle}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {profile.description}
                  </p>
                </div>

                <span
                  className="font-display mt-6 inline-flex items-center gap-1.5 text-xs font-semibold"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  {profile.actionLabel}
                </span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
