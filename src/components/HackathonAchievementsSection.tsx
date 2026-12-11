import { Award, Calendar, ExternalLink, MapPin, Presentation, ShieldCheck, Trophy } from 'lucide-react';
import { motion } from 'motion/react';
import { ACHIEVEMENT_ENTRIES, HACKATHON_FEATURE } from '../data/portfolioData';

const ACHIEVEMENT_ICONS: Record<string, typeof Trophy> = {
  szikra: Trophy,
  paper: Presentation,
  events: Award,
};

export function HackathonAchievementsSection() {
  return (
    <section
      id="achievements"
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
            Hackathons &amp; Achievements
          </p>
          <h2
            className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Innovation Challenges &amp; Milestones
          </h2>
        </motion.div>

        {/* Dedicated NIRAL Hackathon 2026 Feature */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 0.48 }}
          className="mb-10 rounded-xl border p-6 sm:p-8"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--accent-border)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div
              className="flex flex-wrap items-center gap-2.5 text-xs font-semibold"
              style={{ color: 'var(--accent-cyan)' }}
            >
              <span>Hackathon Experience</span>
              <span aria-hidden="true">·</span>
              <span>{HACKATHON_FEATURE.format}</span>
            </div>
            <div
              className="flex flex-wrap items-center gap-4 text-xs font-medium"
              style={{ color: 'var(--text-muted)' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {HACKATHON_FEATURE.dates}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Coimbatore
              </span>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div>
                <h3
                  className="font-display text-2xl font-bold sm:text-3xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {HACKATHON_FEATURE.title}
                </h3>
                <p
                  className="mt-1 text-sm font-medium sm:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {HACKATHON_FEATURE.institution}
                </p>
              </div>

              <p
                className="text-sm leading-relaxed sm:text-base"
                style={{ color: 'var(--text-muted)' }}
              >
                {HACKATHON_FEATURE.description}
              </p>

              <div
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-4"
                style={{
                  backgroundColor: 'var(--bg-surface-alt)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <ShieldCheck
                      className="h-4 w-4"
                      style={{ color: 'var(--accent-primary)' }}
                      aria-hidden="true"
                    />
                    <span
                      className="font-display text-xs font-semibold tracking-wider uppercase"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Project Entry
                    </span>
                  </div>
                  <p
                    className="font-display text-sm font-semibold sm:text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {HACKATHON_FEATURE.projectTitle}
                  </p>
                </div>

                {HACKATHON_FEATURE.projectDemoUrl && (
                  <a
                    href={HACKATHON_FEATURE.projectDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors hover:border-[var(--accent-primary)]"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--accent-border)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div
              className="flex flex-col justify-center border-t pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <h4
                className="font-display mb-3 text-xs font-semibold tracking-wider uppercase"
                style={{ color: 'var(--text-muted)' }}
              >
                Experience &amp; Takeaways
              </h4>
              <ul className="space-y-2.5">
                {HACKATHON_FEATURE.takeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.article>

        {/* Additional Achievements Grid */}
        <div className="grid gap-5 md:grid-cols-3">
          {ACHIEVEMENT_ENTRIES.map((item, idx) => {
            const Icon = ACHIEVEMENT_ICONS[item.id] || Award;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="flex flex-col justify-between rounded-xl border p-6 transition-colors duration-200 hover:border-[var(--accent-border)]"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-lg"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className="text-xs font-medium"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {item.category}
                    </span>
                  </div>

                  <h3
                    className="font-display mb-1.5 text-lg font-bold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mb-3 text-xs font-semibold"
                    style={{ color: 'var(--accent-cyan)' }}
                  >
                    {item.organization}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
