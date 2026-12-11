import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Globe,
  Wrench,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS: Record<string, typeof Code2> = {
  programming: Code2,
  web: Globe,
  database: Database,
  core: Cpu,
  tools: Wrench,
  interests: BrainCircuit,
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b py-20 sm:py-24"
      style={{
        backgroundColor: 'var(--bg-surface-alt)',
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
            Technical Skills
          </p>
          <h2
            className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Languages, Tools &amp; Core Foundations
          </h2>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.id] || Code2;

            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="flex flex-col gap-5 rounded-xl border p-6 transition-colors duration-200 hover:border-[var(--accent-border)]"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3
                    className="font-display text-lg font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {category.title}
                  </h3>
                </div>

                <ul className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors duration-150 hover:border-[var(--accent-border)]"
                      style={{
                        backgroundColor: 'var(--bg-surface-alt)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
