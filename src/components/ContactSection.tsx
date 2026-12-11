import { Check, Code2, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { FormEvent, useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedMailto, setValidatedMailto] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setStatusMessage(`Email address: ${PERSONAL_INFO.email}`);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please add a subject (at least 3 characters).';
    }
    if (message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setValidatedMailto(null);
      setStatusMessage('Please fix the highlighted fields above.');
      return;
    }

    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`;
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(body)}`;

    setValidatedMailto(mailtoUrl);
    setStatusMessage(
      'Your message passed validation. Because no email backend server is connected to this frontend portfolio, no message has been sent automatically—click "Open Email Draft" below to send via your email app.'
    );
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24"
      style={{ backgroundColor: 'var(--bg-surface-alt)' }}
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
            Contact
          </p>
          <h2
            className="font-display text-3xl font-bold tracking-tight text-balance sm:text-4xl"
            style={{ color: 'var(--text-primary)' }}
          >
            LET&apos;S BUILD SOMETHING MEANINGFUL.
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="space-y-6 lg:col-span-5"
          >
            <p
              className="text-base leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              Open to internship conversations, technical collaborations,
              hackathons, and software engineering opportunities.
            </p>

            <div
              className="space-y-4 rounded-xl border p-5"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div>
                <p
                  className="mb-1 text-xs font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Direct Email
                </p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="font-display text-sm font-semibold break-all hover:underline sm:text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {PERSONAL_INFO.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors hover:border-[var(--accent-primary)]"
                    style={{
                      backgroundColor: 'var(--bg-surface-alt)',
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5"
                          style={{ color: 'var(--status-success)' }}
                          aria-hidden="true"
                        />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div
                className="border-t pt-4"
                style={{ borderColor: 'var(--border-subtle)' }}
              >
                <p
                  className="mb-1 text-xs font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Location
                </p>
                <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                  {PERSONAL_INFO.location}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="font-display inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5 sm:text-sm"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--text-on-accent)',
                }}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Email</span>
              </a>
              <a
                href={PERSONAL_INFO.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--accent-primary)] sm:text-sm"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--accent-primary)] sm:text-sm"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.links.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--accent-primary)] sm:text-sm"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-primary)',
                }}
              >
                <Code2 className="h-4 w-4" aria-hidden="true" />
                <span>LeetCode</span>
              </a>
            </div>
          </motion.div>

          {/* Right Form Panel */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="space-y-5 rounded-xl border p-6 sm:p-8 lg:col-span-7"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="font-display mb-1.5 block text-xs font-semibold tracking-wide uppercase"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
                  }}
                  aria-invalid={Boolean(errors.name)}
                  placeholder="Your full name"
                  className="min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    borderColor: errors.name ? '#f87171' : 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.name && (
                  <p className="mt-1 text-xs text-red-400" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="font-display mb-1.5 block text-xs font-semibold tracking-wide uppercase"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                  }}
                  aria-invalid={Boolean(errors.email)}
                  placeholder="you@example.com"
                  className="min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                  style={{
                    backgroundColor: 'var(--bg-input)',
                    borderColor: errors.email ? '#f87171' : 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="font-display mb-1.5 block text-xs font-semibold tracking-wide uppercase"
                style={{ color: 'var(--text-secondary)' }}
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((p) => ({ ...p, subject: undefined }));
                }}
                aria-invalid={Boolean(errors.subject)}
                placeholder="Internship inquiry or project collaboration"
                className="min-h-[44px] w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg-input)',
                  borderColor: errors.subject ? '#f87171' : 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
              {errors.subject && (
                <p className="mt-1 text-xs text-red-400" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="font-display mb-1.5 block text-xs font-semibold tracking-wide uppercase"
                style={{ color: 'var(--text-secondary)' }}
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((p) => ({ ...p, message: undefined }));
                }}
                aria-invalid={Boolean(errors.message)}
                placeholder="Write your message here..."
                className="w-full rounded-lg border px-3.5 py-2.5 text-sm transition-colors focus:border-[var(--accent-primary)] focus:outline-none"
                style={{
                  backgroundColor: 'var(--bg-input)',
                  borderColor: errors.message ? '#f87171' : 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-400" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="font-display min-h-[44px] cursor-pointer rounded-xl px-6 py-2.5 text-sm font-semibold transition-transform duration-150 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--accent-primary)',
                  color: 'var(--text-on-accent)',
                }}
              >
                Validate &amp; Prepare Message
              </button>
            </div>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className="space-y-3 rounded-xl border p-4 text-sm"
                style={{
                  backgroundColor: validatedMailto
                    ? 'var(--accent-soft)'
                    : 'rgba(248, 113, 113, 0.1)',
                  borderColor: validatedMailto ? 'var(--accent-border)' : '#f87171',
                  color: 'var(--text-primary)',
                }}
              >
                <p className="leading-relaxed">{statusMessage}</p>
                {validatedMailto && (
                  <a
                    href={validatedMailto}
                    className="font-display inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold"
                    style={{
                      backgroundColor: 'var(--accent-primary)',
                      color: 'var(--text-on-accent)',
                    }}
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Email Draft</span>
                  </a>
                )}
              </div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
