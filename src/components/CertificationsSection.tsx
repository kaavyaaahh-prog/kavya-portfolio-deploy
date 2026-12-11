import { Award, Building2, Calendar, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { useMemo, useState } from 'react';
import { CERTIFICATION_GROUPS } from '../data/portfolioData';

export function CertificationsSection() {
  const [selectedGroupId, setSelectedGroupId] = useState<string>('all');

  const verifiedGroups = useMemo(() => {
    return CERTIFICATION_GROUPS.map((group) => ({
      ...group,
      certificates: group.certificates.filter(
        (cert) => cert.title.trim().length > 0 && cert.issuer.trim().length > 0
      ),
    })).filter((group) => group.certificates.length > 0);
  }, []);

  const visibleGroups = useMemo(() => {
    if (selectedGroupId === 'all') {
      return verifiedGroups;
    }
    return verifiedGroups.filter((g) => g.id === selectedGroupId);
  }, [selectedGroupId, verifiedGroups]);

  if (verifiedGroups.length === 0) {
    return null;
  }

  return (
    <section
      id="certifications"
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
            Certifications &amp; Professional Learning
          </p>
          <h2
            className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            Verified Credentials
          </h2>
          <p className="mt-3 text-base" style={{ color: 'var(--text-muted)' }}>
            Completed technical certifications grouped by issuing organization.
          </p>
        </motion.div>

        {/* Provider Filter Bar (only populated verified providers) */}
        {verifiedGroups.length > 1 && (
          <div
            role="tablist"
            aria-label="Filter certifications by issuing organization"
            className="mb-10 flex flex-wrap gap-1.5 rounded-xl border p-1.5"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroupId === 'all'}
              onClick={() => setSelectedGroupId('all')}
              className="font-display min-h-[38px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm"
              style={{
                backgroundColor:
                  selectedGroupId === 'all'
                    ? 'var(--accent-primary)'
                    : 'transparent',
                color:
                  selectedGroupId === 'all'
                    ? 'var(--text-on-accent)'
                    : 'var(--text-muted)',
              }}
            >
              All Organizations
            </button>

            {verifiedGroups.map((group) => {
              const isSelected = selectedGroupId === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedGroupId(group.id)}
                  className="font-display min-h-[38px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors sm:text-sm"
                  style={{
                    backgroundColor: isSelected
                      ? 'var(--accent-primary)'
                      : 'transparent',
                    color: isSelected
                      ? 'var(--text-on-accent)'
                      : 'var(--text-muted)',
                  }}
                >
                  {group.providerShort}
                </button>
              );
            })}
          </div>
        )}

        {/* Grouped Verified Certificates */}
        <div className="space-y-8">
          {visibleGroups.map((group, groupIdx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: groupIdx * 0.04 }}
              className="rounded-2xl border p-6 sm:p-7"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div
                className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-5"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: 'var(--accent-soft)',
                      color: 'var(--accent-primary)',
                    }}
                  >
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3
                    className="font-display text-xl font-bold sm:text-2xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {group.groupTitle}
                  </h3>
                </div>

                <span
                  className="font-mono-num text-xs font-medium"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {group.certificates.length}{' '}
                  {group.certificates.length === 1
                    ? 'Certificate'
                    : 'Certificates'}
                </span>
              </div>

              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.certificates.map((cert, idx) => (
                  <article
                    key={cert.id}
                    className="flex flex-col justify-between rounded-xl border p-5 transition-colors duration-200 hover:border-[var(--accent-border)]"
                    style={{
                      backgroundColor: 'var(--bg-surface-alt)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <span
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent-primary)',
                          }}
                        >
                          <Award className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span
                          className="font-mono-num text-xs"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          0{idx + 1}
                        </span>
                      </div>

                      <p
                        className="mb-1.5 text-xs font-semibold"
                        style={{ color: 'var(--accent-cyan)' }}
                      >
                        {cert.issuer}
                        <span className="mx-1.5 opacity-60" aria-hidden="true">
                          ·
                        </span>
                        <span style={{ color: 'var(--text-muted)' }}>
                          {cert.focus}
                        </span>
                      </p>

                      <h4
                        className="font-display mb-2.5 text-base font-bold leading-snug sm:text-lg"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {cert.title}
                      </h4>

                      {cert.completionDate && (
                        <p
                          className="mb-2.5 inline-flex items-center gap-1.5 text-xs font-medium"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{cert.completionDate}</span>
                        </p>
                      )}

                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {cert.description}
                      </p>
                    </div>

                    {cert.certificateUrl && (
                      <div
                        className="mt-5 border-t pt-4"
                        style={{ borderColor: 'var(--border-subtle)' }}
                      >
                        <a
                          href={cert.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display inline-flex min-h-[38px] items-center gap-2 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors hover:border-[var(--accent-primary)]"
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            borderColor: 'var(--border-strong)',
                            color: 'var(--text-primary)',
                          }}
                        >
                          <span>View Certificate</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
