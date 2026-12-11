import { Briefcase } from 'lucide-react';
import { motion } from 'motion/react';
import { INTERNSHIP_ENTRIES } from '../data/portfolioData';

export function ExperienceSection() {
  return (
    <section
      id="experience"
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
            Internship Experience
          </p>
          <h2
            className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Artificial Intelligence Exposure &amp; Training
          </h2>
          <p className="mt-3 text-base" style={{ color: 'var(--text-muted)' }}>
            Practical internship programmes focused on Artificial Intelligence
            fundamentals, Generative AI tooling, and applied problem-solving.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-2">
          {INTERNSHIP_ENTRIES.map((intern, idx) => (
            <motion.article
              key={intern.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-xl border p-7 transition-colors duration-200 hover:border-[var(--accent-border)]"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-medium">
                  <div className="flex items-center gap-2" style={{ color: 'var(--text-muted)' }}>
                    <span className="font-mono-num" style={{ color: 'var(--accent-cyan)' }}>
                      {intern.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{intern.period}</span>
                  </div>
                  <span
                    className="font-display font-semibold"
                    style={{
                      color: intern.isOngoing ? 'var(--accent-cyan)' : 'var(--accent-primary)',
                    }}
                  >
                    {intern.status}
                  </span>
                </div>

                <div className="mb-3 flex items-start gap-3">
                  <span
                    className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Briefcase className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3
                      className="font-display text-xl font-bold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {intern.role}
                    </h3>
                    <p
                      className="text-sm font-semibold"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {intern.company}
                    </p>
                  </div>
                </div>

                <p
                  className="mb-5 text-sm leading-relaxed sm:text-[0.9375rem]"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {intern.summary}
                </p>

                <div
                  className="space-y-4 border-t pt-5"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <div>
                    <h4
                      className="font-display mb-2 text-xs font-semibold tracking-wider uppercase"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Responsibilities &amp; Focus
                    </h4>
                    <ul className="space-y-1.5">
                      {intern.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: 'var(--accent-primary)' }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4
                      className="font-display mb-2 text-xs font-semibold tracking-wider uppercase"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Learning Outcomes
                    </h4>
                    <ul className="space-y-1.5">
                      {intern.learningOutcomes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: 'var(--accent-cyan)' }}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
