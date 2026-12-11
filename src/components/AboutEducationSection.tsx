import { Award, ChevronDown, Code2, Cpu, GraduationCap, Lightbulb, School } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { EDUCATION_ENTRIES, PERSONAL_INFO } from '../data/portfolioData';

const ABOUT_FOCUS_AREAS = [
  {
    index: '01',
    title: 'Software Development',
    description:
      'Writing clean, structured code across Python, Java, C, and C++ while building practical backend and full-stack applications.',
    icon: Code2,
  },
  {
    index: '02',
    title: 'Artificial Intelligence',
    description:
      'Exploring AI fundamentals, Generative AI models, and applied LLM workflows through internships and hands-on tooling.',
    icon: Cpu,
  },
  {
    index: '03',
    title: 'Continuous Learning',
    description:
      'Strengthening core computer science concepts, participating in hackathons, and iterating through technical challenges.',
    icon: Lightbulb,
  },
];

const EDUCATION_ICONS = {
  undergraduate: GraduationCap,
  hsc: Award,
  school: School,
};

export function AboutEducationSection() {
  const [activeEduId, setActiveEduId] = useState<string>(EDUCATION_ENTRIES[0].id);

  return (
    <>
      {/* ABOUT ME SECTION */}
      <section
        id="about"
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
              About Me
            </p>
            <h2
              className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Curiosity Meets Disciplined Engineering.
            </h2>
          </motion.div>

          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="space-y-5 lg:col-span-5"
            >
              <p
                className="text-lg font-medium leading-relaxed"
                style={{ color: 'var(--text-primary)' }}
              >
                {PERSONAL_INFO.aboutBio}
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: 'var(--text-muted)' }}
              >
                {PERSONAL_INFO.aboutExtended}
              </p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {ABOUT_FOCUS_AREAS.map((area, idx) => {
                const Icon = area.icon;
                return (
                  <motion.article
                    key={area.index}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="flex flex-col justify-between rounded-xl border p-6 transition-colors duration-200 hover:border-[var(--accent-border)]"
                    style={{
                      backgroundColor: 'var(--bg-card)',
                      borderColor: 'var(--border-subtle)',
                      boxShadow: 'var(--shadow-card)',
                    }}
                  >
                    <div>
                      <div className="mb-5 flex items-center justify-between">
                        <span
                          className="font-mono-num text-xs font-medium"
                          style={{ color: 'var(--accent-cyan)' }}
                        >
                          {area.index}
                        </span>
                        <span
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent-primary)',
                          }}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <h3
                        className="font-display mb-2.5 text-lg font-semibold"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {area.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {area.description}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION & ACADEMIC JOURNEY TIMELINE SECTION */}
      <section
        id="education"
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
              Education &amp; Academic Journey
            </p>
            <h2
              className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
              style={{ color: 'var(--text-primary)' }}
            >
              Academic Timeline
            </h2>
            <p className="mt-3 text-base" style={{ color: 'var(--text-muted)' }}>
              Undergraduate, higher secondary, and foundational school milestones.
              Select any stage to expand highlights.
            </p>
          </motion.div>

          <div className="relative pl-9 sm:pl-12">
            {/* Vertical timeline rail */}
            <div
              className="absolute top-3 bottom-3 left-3.5 w-px sm:left-4"
              style={{
                background:
                  'linear-gradient(180deg, var(--accent-primary), var(--border-subtle))',
              }}
              aria-hidden="true"
            />

            <div className="space-y-6">
              {EDUCATION_ENTRIES.map((edu, index) => {
                const isSelected = activeEduId === edu.id;
                const Icon =
                  EDUCATION_ICONS[edu.id as keyof typeof EDUCATION_ICONS] ||
                  GraduationCap;

                return (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: index * 0.08 }}
                    className="relative"
                  >
                    {/* Timeline Icon Node */}
                    <span
                      className="absolute top-7 -left-9 flex h-7 w-7 items-center justify-center rounded-full border transition-colors sm:-left-12 sm:h-8 sm:w-8"
                      style={{
                        backgroundColor: isSelected
                          ? 'var(--accent-primary)'
                          : 'var(--bg-canvas)',
                        borderColor: isSelected
                          ? 'var(--accent-primary)'
                          : 'var(--accent-border)',
                        color: isSelected
                          ? 'var(--text-on-accent)'
                          : 'var(--accent-primary)',
                      }}
                      aria-hidden="true"
                    >
                      <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </span>

                    <article
                      className="rounded-xl border transition-all duration-200"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        borderColor: isSelected
                          ? 'var(--accent-border)'
                          : 'var(--border-subtle)',
                        boxShadow: isSelected ? 'var(--shadow-card)' : 'none',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setActiveEduId((prev) => (prev === edu.id ? '' : edu.id))
                        }
                        aria-expanded={isSelected}
                        className="flex w-full cursor-pointer flex-col gap-4 p-6 text-left sm:p-7"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div>
                            <div
                              className="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold"
                              style={{ color: 'var(--accent-cyan)' }}
                            >
                              <span>{edu.stage}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono-num">{edu.periodLabel}</span>
                              {edu.university && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>{edu.university}</span>
                                </>
                              )}
                            </div>

                            <h3
                              className="font-display text-xl font-bold sm:text-2xl"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {edu.institution}
                            </h3>

                            <p
                              className="mt-1.5 text-sm font-medium sm:text-base"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {edu.qualification}
                              {edu.department ? ` — ${edu.department}` : ''}
                            </p>
                          </div>

                          <div className="flex items-center gap-4">
                            {edu.metricLabel && edu.metricValue && (
                              <div className="text-right">
                                <span
                                  className="block text-[11px] font-medium uppercase tracking-wider"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  {edu.metricLabel}
                                </span>
                                <span
                                  className="font-mono-num text-lg font-semibold"
                                  style={{ color: 'var(--accent-primary)' }}
                                >
                                  {edu.metricValue}
                                </span>
                              </div>
                            )}
                            <ChevronDown
                              className={`h-5 w-5 transition-transform duration-200 ${
                                isSelected ? 'rotate-180' : ''
                              }`}
                              style={{ color: 'var(--text-muted)' }}
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      </button>

                      {isSelected && (
                        <div
                          className="border-t px-6 pt-4 pb-6 sm:px-7"
                          style={{ borderColor: 'var(--border-subtle)' }}
                        >
                          <p
                            className="mb-3 text-xs font-semibold tracking-wider uppercase"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            Academic Overview
                          </p>
                          <ul className="space-y-2">
                            {edu.highlights.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm leading-relaxed"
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
                      )}
                    </article>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
