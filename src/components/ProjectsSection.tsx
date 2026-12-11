import {
  ArrowRight,
  ChevronRight,
  ExternalLink,
  Github,
  Globe,
  Search,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import {
  PROJECT_ENTRIES,
  ProjectCategory,
  ProjectEntry,
} from '../data/portfolioData';

type FilterOption = 'All Projects' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All Projects',
  'Web Development',
  'AI & Data',
  'Security',
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All Projects');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectEntry | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedProject]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECT_ENTRIES.filter((project) => {
      const matchesCategory =
        activeFilter === 'All Projects' ||
        project.categories.includes(activeFilter);
      const haystack = [
        project.title,
        project.subtitle,
        project.summary,
        project.problemStatement,
        ...project.technologies,
        ...project.keyFeatures,
      ]
        .join(' ')
        .toLowerCase();
      const matchesSearch = q === '' || haystack.includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <section
      id="projects"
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
          className="mb-10 max-w-2xl"
        >
          <p
            className="font-display mb-2.5 text-xs font-semibold tracking-[0.18em] uppercase"
            style={{ color: 'var(--accent-primary)' }}
          >
            Featured Work
          </p>
          <h2
            className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Engineering Projects
          </h2>
          <p className="mt-3 text-base" style={{ color: 'var(--text-muted)' }}>
            Selected software, AI, and security builds—complete with problem
            framing, system architecture, and verified repositories.
          </p>
        </motion.div>

        {/* Filter Tabs + Search Input */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-1.5 rounded-xl border p-1.5"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className="font-display min-h-[38px] cursor-pointer rounded-lg px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors duration-150 sm:text-sm"
                  style={{
                    backgroundColor: isSelected
                      ? 'var(--accent-primary)'
                      : 'transparent',
                    color: isSelected
                      ? 'var(--text-on-accent)'
                      : 'var(--text-muted)',
                  }}
                >
                  {option}
                </button>
              );
            })}
          </div>

          <div className="relative w-full sm:w-72">
            <label htmlFor="project-search-input" className="sr-only">
              Search projects
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <input
              id="project-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title or tech..."
              className="min-h-[44px] w-full rounded-xl border pr-9 pl-10 text-sm transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-[var(--accent-soft)]"
                style={{ color: 'var(--text-muted)' }}
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Large Individual Project Cards */}
        {filteredProjects.length > 0 ? (
          <div className="space-y-7">
            {filteredProjects.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: idx * 0.05 }}
                className="rounded-xl border p-6 transition-colors duration-200 hover:border-[var(--accent-border)] sm:p-8"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                {/* Header Metadata */}
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <div
                    className="flex flex-wrap items-center gap-2 text-xs font-medium"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <span
                      className="font-mono-num font-semibold"
                      style={{ color: 'var(--accent-cyan)' }}
                    >
                      Project {project.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{project.categories.join(' / ')}</span>
                  </div>

                  <span
                    className="font-display text-xs font-semibold"
                    style={{
                      color: project.isPrototype
                        ? 'var(--status-warning)'
                        : 'var(--accent-primary)',
                    }}
                  >
                    {project.status}
                  </span>
                </div>

                <div className="grid gap-8 lg:grid-cols-12">
                  {/* Left: Overview & Problem Statement */}
                  <div className="space-y-5 lg:col-span-7">
                    <div>
                      <h3
                        className="font-display text-2xl font-bold leading-snug text-balance sm:text-[1.65rem]"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {project.title}
                      </h3>
                      <p
                        className="mt-1 text-sm font-medium"
                        style={{ color: 'var(--accent-cyan)' }}
                      >
                        {project.subtitle}
                      </p>
                    </div>

                    <div>
                      <h4
                        className="font-display mb-1.5 text-xs font-semibold tracking-wider uppercase"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Overview
                      </h4>
                      <p
                        className="text-sm leading-relaxed sm:text-[0.95rem]"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        {project.summary}
                      </p>
                    </div>

                    <div>
                      <h4
                        className="font-display mb-1.5 text-xs font-semibold tracking-wider uppercase"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Problem Statement
                      </h4>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {project.problemStatement}
                      </p>
                    </div>

                    {/* System Pipeline Strip */}
                    <div>
                      <h4
                        className="font-display mb-2.5 text-xs font-semibold tracking-wider uppercase"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Workflow Architecture
                      </h4>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {project.architectureSteps.map((step, stepIdx) => (
                          <div key={step} className="flex items-center gap-1.5">
                            <span
                              className="rounded-md border px-2.5 py-1 text-xs font-medium"
                              style={{
                                backgroundColor: 'var(--bg-surface-alt)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              {step}
                            </span>
                            {stepIdx < project.architectureSteps.length - 1 && (
                              <ChevronRight
                                className="h-3.5 w-3.5 shrink-0"
                                style={{ color: 'var(--accent-primary)' }}
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right: Key Features, Tech & Actions */}
                  <div
                    className="flex flex-col justify-between gap-6 border-t pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <div className="space-y-5">
                      <div>
                        <h4
                          className="font-display mb-2.5 text-xs font-semibold tracking-wider uppercase"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Key Features
                        </h4>
                        <ul className="space-y-2">
                          {project.keyFeatures.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2.5 text-sm"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: 'var(--accent-cyan)' }}
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4
                          className="font-display mb-2.5 text-xs font-semibold tracking-wider uppercase"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          Technologies
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono-num rounded-md border px-2.5 py-1 text-xs"
                              style={{
                                backgroundColor: 'var(--bg-surface-alt)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {project.liveDemoUrl && (
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-display inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap transition-transform duration-150 hover:-translate-y-0.5 sm:text-sm"
                            style={{
                              backgroundColor: 'var(--accent-primary)',
                              color: 'var(--text-on-accent)',
                            }}
                          >
                            <Globe className="h-4 w-4" aria-hidden="true" />
                            <span>Live Demo</span>
                            <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                          </a>
                        )}

                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors hover:border-[var(--accent-primary)] sm:text-sm"
                            style={{
                              backgroundColor: 'var(--bg-surface-alt)',
                              borderColor: 'var(--border-strong)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            <Github className="h-4 w-4" aria-hidden="true" />
                            <span>GitHub</span>
                            <ExternalLink className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="font-display inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors hover:border-[var(--accent-primary)] sm:text-sm"
                        style={{
                          backgroundColor: project.liveDemoUrl
                            ? 'transparent'
                            : 'var(--accent-primary)',
                          borderColor: project.liveDemoUrl
                            ? 'var(--accent-border)'
                            : 'var(--accent-primary)',
                          color: project.liveDemoUrl
                            ? 'var(--accent-primary)'
                            : 'var(--text-on-accent)',
                        }}
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div
            className="flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-12 text-center"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <p
              className="font-display text-lg font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              No matching projects found
            </p>
            <p className="mt-1.5 mb-5 text-sm" style={{ color: 'var(--text-muted)' }}>
              Try adjusting your search query or switching category tabs.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('All Projects');
                setSearchQuery('');
              }}
              className="font-display min-h-[40px] cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold transition-colors hover:border-[var(--accent-primary)]"
              style={{
                borderColor: 'var(--border-strong)',
                color: 'var(--text-primary)',
              }}
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedProject(null);
            }
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-strong)',
              boxShadow: 'var(--shadow-modal)',
            }}
          >
            <div
              className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b px-6 py-5"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div>
                <p
                  className="mb-1 text-xs font-semibold"
                  style={{ color: 'var(--accent-cyan)' }}
                >
                  Project {selectedProject.number} ·{' '}
                  {selectedProject.categories.join(' / ')} ·{' '}
                  {selectedProject.status}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-xl font-bold leading-snug sm:text-2xl"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border transition-colors hover:border-[var(--accent-primary)]"
                style={{
                  backgroundColor: 'var(--bg-surface-alt)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-6 p-6">
              {/* System Architecture Snapshot */}
              <div
                className="rounded-xl border p-4"
                style={{
                  backgroundColor: 'var(--bg-surface-alt)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <p
                  className="font-display mb-3 text-xs font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  System Pipeline Snapshot
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProject.architectureSteps.map((step, stepIdx) => (
                    <div key={step} className="flex items-center gap-2">
                      <span
                        className="rounded-lg border px-3 py-1.5 text-xs font-semibold"
                        style={{
                          backgroundColor: 'var(--bg-card)',
                          borderColor: 'var(--accent-border)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {step}
                      </span>
                      {stepIdx < selectedProject.architectureSteps.length - 1 && (
                        <ChevronRight
                          className="h-4 w-4 shrink-0"
                          style={{ color: 'var(--accent-primary)' }}
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4
                  className="font-display mb-2 text-xs font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Overview
                </h4>
                <p
                  className="text-sm leading-relaxed sm:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {selectedProject.summary}
                </p>
              </div>

              <div>
                <h4
                  className="font-display mb-2 text-xs font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Problem Statement
                </h4>
                <p
                  className="text-sm leading-relaxed sm:text-base"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {selectedProject.problemStatement}
                </p>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <h4
                    className="font-display mb-2.5 text-xs font-semibold tracking-wider uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Objectives
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.objectives.map((obj) => (
                      <li
                        key={obj}
                        className="flex items-start gap-2.5 text-sm"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent-primary)' }}
                          aria-hidden="true"
                        />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4
                    className="font-display mb-2.5 text-xs font-semibold tracking-wider uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Key Features
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.keyFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm"
                        style={{ color: 'var(--text-secondary)' }}
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: 'var(--accent-cyan)' }}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h4
                  className="font-display mb-2.5 text-xs font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Learning Outcomes
                </h4>
                <ul className="space-y-2">
                  {selectedProject.learningOutcomes.map((out) => (
                    <li
                      key={out}
                      className="flex items-start gap-2.5 text-sm"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: 'var(--accent-primary)' }}
                        aria-hidden="true"
                      />
                      <span>{out}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4
                  className="font-display mb-2.5 text-xs font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-num rounded-md border px-3 py-1 text-xs"
                      style={{
                        backgroundColor: 'var(--bg-surface-alt)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-3 border-t pt-5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex flex-wrap items-center gap-3">
                  {selectedProject.liveDemoUrl && (
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display inline-flex min-h-[42px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        color: 'var(--text-on-accent)',
                      }}
                    >
                      <Globe className="h-4 w-4" aria-hidden="true" />
                      <span>Open Live Demo</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-display inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--accent-primary)]"
                      style={{
                        backgroundColor: 'var(--bg-surface-alt)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>Open GitHub Repository</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="font-display min-h-[42px] cursor-pointer rounded-lg border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--accent-primary)]"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
