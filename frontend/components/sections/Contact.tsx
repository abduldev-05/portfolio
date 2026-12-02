'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Github,
  Linkedin,
  AlertCircle,
  Mail,
  Send,
  Copy,
  Check,
  FileDown,
  ArrowUpRight,
  RotateCcw,
  Loader2,
} from 'lucide-react';
import { submitContact, trackResumeDownload } from '@/lib/api';
import { useSiteSettings } from '@/lib/settings-context';
import KarachiClock from '@/components/ui/KarachiClock';
import { useCopyEmail, CopyEmailToast } from '@/components/ui/CopyEmailToast';
import {
  MaskRise,
  ScrambleText,
  SpotlightSurface,
  MagneticAction,
  FlipLinkText,
  MOTION_EASE,
  MOTION_DURATION,
} from '@/components/motion/KineticPrimitives';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';
type FieldName = 'name' | 'email' | 'message';

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PROJECT_TYPES = [
  'Full-Stack Web',
  'AI Agent / RAG',
  'Data Pipeline',
  'Hiring / Role',
] as const;

const TIMELINE_OPTIONS = [
  'ASAP (2-4 weeks)',
  '1-2 months',
  'Flexible',
] as const;

function validateField(field: FieldName, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === 'name') {
    if (trimmed.length < 2) {
      return 'Enter your full name (at least 2 characters).';
    }
    return undefined;
  }
  if (field === 'email') {
    if (!EMAIL_REGEX.test(trimmed)) {
      return 'Enter a valid email address (for example, name@company.com).';
    }
    return undefined;
  }
  if (field === 'message') {
    if (trimmed.length < 10) {
      return 'Please write at least 10 characters about your project or question.';
    }
    return undefined;
  }
  return undefined;
}

export default function Contact() {
  const { settings } = useSiteSettings();
  const prefersReduced = useReducedMotion();
  const mountTimeRef = useRef<number>(Date.now());

  const [status, setStatus] = useState<FormStatus>('idle');
  const [submittedAt, setSubmittedAt] = useState<string>('');
  const [submitError, setSubmitError] = useState<string>('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [projectType, setProjectType] = useState<string | null>(null);
  const [timeline, setTimeline] = useState<string | null>(null);
  const [companyWebsite, setCompanyWebsite] = useState('');
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const [errors, setErrors] = useState<FieldErrors>({});

  useEffect(() => {
    mountTimeRef.current = Date.now();
  }, []);

  const emailVal = settings.email || 'officialargrowthlab@gmail.com';
  const githubUrl = settings.githubUrl || 'https://github.com/abdulrehman';
  const linkedinUrl =
    settings.linkedinUrl || 'https://linkedin.com/in/abdulrehman';
  const resumeHref = settings.resumeUrl || '/cv.pdf';
  const { copied: copiedEmail, copyEmail: handleCopyEmail } = useCopyEmail(
    emailVal,
    2200
  );

  const handleBlur = (field: FieldName, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleFieldChange = (
    field: FieldName,
    value: string,
    setter: React.Dispatch<React.SetStateAction<string>>
  ) => {
    setter(value);
    if (status === 'error') {
      setStatus('idle');
      setSubmitError('');
    }
    if (touched[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err }));
    }
  };

  const handleResetSuccess = () => {
    setStatus('idle');
    setSubmitError('');
    setErrors({});
    setTouched({ name: false, email: false, message: false });
    mountTimeRef.current = Date.now();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError('');

    const elapsedMs = Date.now() - mountTimeRef.current;
    if (companyWebsite.trim().length > 0 || elapsedMs < 2000) {
      setSubmittedAt(
        new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
      );
      setStatus('success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setProjectType(null);
      setTimeline(null);
      return;
    }

    const nextErrors: FieldErrors = {
      name: validateField('name', name),
      email: validateField('email', email),
      message: validateField('message', message),
    };

    setTouched({ name: true, email: true, message: true });
    setErrors(nextErrors);

    if (nextErrors.name || nextErrors.email || nextErrors.message) {
      return;
    }

    const briefParts: string[] = [];
    if (projectType) briefParts.push(`Inquiry: ${projectType}`);
    if (timeline) briefParts.push(`Timeline: ${timeline}`);
    const briefHeader =
      briefParts.length > 0 ? `[${briefParts.join(' | ')}]` : '';

    const trimmedSubject = subject.trim();
    const resolvedSubject = trimmedSubject
      ? (projectType
          ? `[${projectType}] ${trimmedSubject}`
          : trimmedSubject
        ).slice(0, 200)
      : projectType
        ? `${projectType}${timeline ? ` — ${timeline}` : ' Inquiry'}`
        : timeline
          ? `Project Inquiry (${timeline})`
          : 'Portfolio Inquiry';

    const trimmedMessage = message.trim();
    const resolvedMessage = briefHeader
      ? `${briefHeader}\n\n${trimmedMessage}`.slice(0, 2000)
      : trimmedMessage;

    setStatus('loading');

    try {
      await submitContact({
        name: name.trim(),
        email: email.trim(),
        subject: resolvedSubject,
        message: resolvedMessage,
        company_website: companyWebsite,
      });
      setSubmittedAt(
        new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Karachi',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date())
      );
      setStatus('success');
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setProjectType(null);
      setTimeline(null);
      setErrors({});
      setTouched({ name: false, email: false, message: false });
    } catch (err) {
      setStatus('error');
      const detail =
        err instanceof Error && err.message
          ? err.message
          : 'Unable to reach the contact API right now.';
      setSubmitError(
        `${detail} Your message is still here — try again or copy ${emailVal} directly.`
      );
    }
  };

  const inputBaseClass =
    'w-full min-h-[44px] rounded-xl bg-[#111008] border px-3.5 py-2.5 text-base font-sans text-[#F0ECD8] placeholder:text-[#B5AFA0]/45 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]';

  return (
    <section
      id="contact"
      className="py-24 lg:py-32 bg-[#111008] border-t border-[#F0ECD8]/[0.12] relative"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center">
                <span
                  aria-hidden="true"
                  className="w-6 h-[2px] bg-[#D4A843] inline-block align-middle mr-3 shrink-0"
                />
                <ScrambleText
                  text="06 — GET IN TOUCH"
                  className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4A843]"
                />
              </div>
              <KarachiClock />
            </div>
            <h2
              aria-label="Let's build your next project."
              className="font-serif font-bold text-[34px] sm:text-[46px] lg:text-[54px] leading-[1.08] tracking-[-0.025em] text-[#F0ECD8]"
            >
              <MaskRise delay={0.05}>Let&apos;s build your next</MaskRise>
              <MaskRise delay={0.14}>
                <span className="italic font-semibold text-[#D4A843]">
                  project.
                </span>
              </MaskRise>
            </h2>
            <p className="font-sans text-sm sm:text-base leading-[1.6] text-[#B5AFA0] max-w-[44ch]">
              Have a project or role in mind? Drop a message and I&apos;ll reply
              within 24 hours.
            </p>
          </div>

          <div className="space-y-3">
            <SpotlightSurface className="rounded-xl bg-[#18160F] border border-[#F0ECD8]/[0.16] p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#242219] border border-[#D4A843]/30 text-[#D4A843] flex items-center justify-center shrink-0">
                    <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#B5AFA0]">
                      Direct Email
                    </span>
                    <span className="block font-mono text-xs text-[#F0ECD8] truncate">
                      {emailVal}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={
                    copiedEmail
                      ? 'Copied to clipboard'
                      : 'Copy professional email'
                  }
                  className={`min-h-[44px] px-3.5 rounded-lg border font-mono text-xs inline-flex items-center gap-1.5 transition-colors duration-75 cursor-pointer shrink-0 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                    copiedEmail
                      ? 'bg-[#10B981]/15 border-[#10B981]/50 text-[#10B981] font-semibold'
                      : 'bg-[#242219] border-[#D4A843]/30 text-[#F0ECD8] [@media(hover:hover)]:hover:border-[#F0C060]'
                  }`}
                >
                  {copiedEmail ? (
                    <>
                      <Check size={13} strokeWidth={1.75} aria-hidden="true" />
                      <span>Copied to clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        size={13}
                        strokeWidth={1.5}
                        aria-hidden="true"
                        className="text-[#D4A843]"
                      />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>
            </SpotlightSurface>

            <SpotlightSurface className="rounded-xl bg-[#18160F] border border-[#F0ECD8]/[0.16] [@media(hover:hover)]:hover:border-[#D4A843]/75 [@media(hover:hover)]:hover:shadow-[0_0_0_1px_rgba(212,168,67,0.22)] transition-colors">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[60px] p-4 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] rounded-xl"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#242219] border border-[#F0ECD8]/10 text-[#D4A843] flex items-center justify-center shrink-0">
                    <Github size={16} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#B5AFA0]">
                      GitHub
                    </span>
                    <span className="block font-sans text-xs font-medium text-[#F0ECD8] truncate">
                      View Repositories &amp; Code
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[#D4A843] shrink-0"
                />
              </a>
            </SpotlightSurface>

            <SpotlightSurface className="rounded-xl bg-[#18160F] border border-[#F0ECD8]/[0.16] [@media(hover:hover)]:hover:border-[#D4A843]/75 [@media(hover:hover)]:hover:shadow-[0_0_0_1px_rgba(212,168,67,0.22)] transition-colors">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[60px] p-4 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] rounded-xl"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#242219] border border-[#F0ECD8]/10 text-[#D4A843] flex items-center justify-center shrink-0">
                    <Linkedin size={16} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#B5AFA0]">
                      LinkedIn
                    </span>
                    <span className="block font-sans text-xs font-medium text-[#F0ECD8] truncate">
                      Connect with Abdul Rehman Tahir
                    </span>
                  </div>
                </div>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  aria-hidden="true"
                  className="text-[#D4A843] shrink-0"
                />
              </a>
            </SpotlightSurface>

            <SpotlightSurface className="rounded-xl bg-[#18160F] border border-[#F0ECD8]/[0.16] [@media(hover:hover)]:hover:border-[#D4A843]/75 [@media(hover:hover)]:hover:shadow-[0_0_0_1px_rgba(212,168,67,0.22)] transition-colors">
              <a
                href={resumeHref}
                download
                onClick={() => trackResumeDownload()}
                className="min-h-[60px] p-4 flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] rounded-xl"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#242219] border border-[#F0ECD8]/10 text-[#D4A843] flex items-center justify-center shrink-0">
                    <FileDown size={16} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-[#B5AFA0]">
                      Download CV
                    </span>
                    <span className="block font-sans text-xs font-medium text-[#F0ECD8] truncate">
                      Resume (/cv.pdf)
                    </span>
                  </div>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.10em] text-[#D4A843] shrink-0">
                  PDF
                </span>
              </a>
            </SpotlightSurface>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SpotlightSurface className="rounded-2xl bg-[#18160F] border border-[#F0ECD8]/[0.16] p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="contact-confirmed"
                  initial={
                    prefersReduced
                      ? { opacity: 0 }
                      : { clipPath: 'circle(0% at 50% 50%)', opacity: 0.6 }
                  }
                  animate={{
                    clipPath: 'circle(150% at 50% 50%)',
                    opacity: 1,
                  }}
                  exit={
                    prefersReduced
                      ? { opacity: 0 }
                      : { clipPath: 'circle(0% at 50% 50%)', opacity: 0 }
                  }
                  transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
                  role="status"
                  aria-live="polite"
                  className="py-6 space-y-6"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#10B981]/15 border border-[#10B981]/40 text-[#10B981] flex items-center justify-center">
                    <CheckCircle2
                      size={22}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="space-y-2">
                    <span className="inline-block font-mono text-[10px] uppercase tracking-[0.14em] text-[#10B981]">
                      CONFIRMED AT {submittedAt || 'PKT'} &middot; UTC+5
                    </span>
                    <h3 className="font-serif font-normal text-2xl sm:text-3xl text-[#F0ECD8]">
                      Message sent.
                    </h3>
                    <p className="font-sans text-sm sm:text-base leading-[1.6] text-[#B5AFA0] max-w-[52ch]">
                      Thanks for reaching out. I read every message myself and
                      will get back to you within 24 hours.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetSuccess}
                    className="min-h-[44px] px-5 rounded-xl bg-[#242219] border border-[#D4A843]/35 text-[#F0ECD8] font-mono text-xs uppercase tracking-[0.08em] inline-flex items-center gap-2 transition-colors [@media(hover:hover)]:hover:border-[#F0C060] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
                  >
                    <RotateCcw size={14} strokeWidth={1.5} aria-hidden="true" />
                    <span>Send Another Message</span>
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="contact-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-[20px]"
                >
                  <input
                    type="text"
                    name="company_website"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-[20px]">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.10em] text-[#F0ECD8] mb-[6px]"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        autoComplete="name"
                        value={name}
                        onChange={(e) =>
                          handleFieldChange('name', e.target.value, setName)
                        }
                        onBlur={(e) => handleBlur('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        placeholder="Sarah Jenkins"
                        className={`${inputBaseClass} ${
                          errors.name
                            ? 'border-[#F43F5E]'
                            : 'border-[#F0ECD8]/10 focus:border-[#D4A843]'
                        }`}
                      />
                      <AnimatePresence>
                        {errors.name && (
                          <motion.p
                            id="contact-name-error"
                            role="alert"
                            initial={
                              prefersReduced
                                ? { opacity: 0 }
                                : { opacity: 0, y: -6 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={
                              prefersReduced
                                ? { opacity: 0 }
                                : { opacity: 0, y: -6 }
                            }
                            transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
                            className="mt-1.5 flex items-start gap-1.5 font-sans text-xs text-[#FB7185]"
                          >
                            <AlertCircle
                              size={14}
                              strokeWidth={1.5}
                              aria-hidden="true"
                              className="shrink-0 mt-0.5"
                            />
                            <span>{errors.name}</span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.10em] text-[#F0ECD8] mb-[6px]"
                      >
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) =>
                          handleFieldChange('email', e.target.value, setEmail)
                        }
                        onBlur={(e) => handleBlur('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        placeholder="sarah@company.com"
                        className={`${inputBaseClass} ${
                          errors.email
                            ? 'border-[#F43F5E]'
                            : 'border-[#F0ECD8]/10 focus:border-[#D4A843]'
                        }`}
                      />
                      <AnimatePresence>
                        {errors.email && (
                          <motion.p
                            id="contact-email-error"
                            role="alert"
                            initial={
                              prefersReduced
                                ? { opacity: 0 }
                                : { opacity: 0, y: -6 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            exit={
                              prefersReduced
                                ? { opacity: 0 }
                                : { opacity: 0, y: -6 }
                            }
                            transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
                            className="mt-1.5 flex items-start gap-1.5 font-sans text-xs text-[#FB7185]"
                          >
                            <AlertCircle
                              size={14}
                              strokeWidth={1.5}
                              aria-hidden="true"
                              className="shrink-0 mt-0.5"
                            />
                            <span>{errors.email}</span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block font-mono text-[11px] uppercase tracking-[0.10em] text-[#F0ECD8] mb-[6px]"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Website, web app, data tool, or AI project"
                      className={`${inputBaseClass} border-[#F0ECD8]/10 focus:border-[#D4A843]`}
                    />
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        label: 'Project Type',
                        options: PROJECT_TYPES,
                        selected: projectType,
                        onSelect: setProjectType,
                      },
                      {
                        label: 'Timeline',
                        options: TIMELINE_OPTIONS,
                        selected: timeline,
                        onSelect: setTimeline,
                      },
                    ].map((group) => (
                      <div key={group.label}>
                        <span className="block font-mono text-[11px] uppercase tracking-[0.10em] text-[#F0ECD8] mb-2">
                          {group.label}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {group.options.map((option) => {
                            const isActive = group.selected === option;
                            return (
                              <button
                                key={option}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() =>
                                  group.onSelect((prev) =>
                                    prev === option ? null : option
                                  )
                                }
                                className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                                  isActive
                                    ? 'bg-[#D4A843] text-[#111008] border-[#F0C060] font-medium'
                                    : 'border-[#D4A843]/35 bg-[#14120C] text-[#B5AFA0] [@media(hover:hover)]:hover:border-[#D4A843]/70 [@media(hover:hover)]:hover:text-[#F0ECD8]'
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-[6px]">
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-[11px] uppercase tracking-[0.10em] text-[#F0ECD8]"
                      >
                        Message *
                      </label>
                      <span className="font-mono text-[10px] tabular-nums-strict text-[#B5AFA0]">
                        {message.trim().length} / 10+ chars
                      </span>
                    </div>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      minLength={10}
                      rows={5}
                      value={message}
                      onChange={(e) =>
                        handleFieldChange('message', e.target.value, setMessage)
                      }
                      onBlur={(e) => handleBlur('message', e.target.value)}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder="Tell me a bit about what you want to build, your timeline, or the role..."
                      className={`${inputBaseClass} resize-y min-h-[136px] ${
                        errors.message
                          ? 'border-[#F43F5E]'
                          : 'border-[#F0ECD8]/10 focus:border-[#D4A843]'
                      }`}
                    />
                    <AnimatePresence>
                      {errors.message && (
                        <motion.p
                          id="contact-message-error"
                          role="alert"
                          initial={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, y: -6 }
                          }
                          animate={{ opacity: 1, y: 0 }}
                          exit={
                            prefersReduced
                              ? { opacity: 0 }
                              : { opacity: 0, y: -6 }
                          }
                          transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
                          className="mt-1.5 flex items-start gap-1.5 font-sans text-xs text-[#FB7185]"
                        >
                          <AlertCircle
                            size={14}
                            strokeWidth={1.5}
                            aria-hidden="true"
                            className="shrink-0 mt-0.5"
                          />
                          <span>{errors.message}</span>
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  <AnimatePresence>
                    {status === 'error' && submitError && (
                      <motion.div
                        role="alert"
                        initial={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, y: -6 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={
                          prefersReduced
                            ? { opacity: 0 }
                            : { opacity: 0, y: -6 }
                        }
                        transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
                        className="p-4 rounded-xl bg-[#F43F5E]/10 border border-[#F43F5E]/35 flex items-start gap-2.5 text-xs font-sans text-[#FB7185]"
                      >
                        <AlertCircle
                          size={15}
                          strokeWidth={1.5}
                          aria-hidden="true"
                          className="shrink-0 mt-0.5"
                        />
                        <span>{submitError}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <MagneticAction className="w-full" strength={4}>
                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      aria-busy={status === 'loading'}
                      className="relative w-full min-h-[48px] px-6 rounded-xl bg-[#D4A843] [@media(hover:hover)]:hover:bg-[#F0C060] text-[#111008] font-mono text-xs font-semibold uppercase tracking-[0.10em] inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer disabled:opacity-65 disabled:cursor-wait focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] focus-visible:ring-offset-2 focus-visible:ring-offset-[#191710]"
                    >
                      <span
                        className={`inline-flex items-center gap-2 transition-opacity ${
                          status === 'loading' ? 'opacity-0' : 'opacity-100'
                        }`}
                      >
                        <Send size={15} strokeWidth={1.75} aria-hidden="true" />
                        <FlipLinkText text="Send Message" />
                      </span>
                      {status === 'loading' && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 inline-flex items-center justify-center"
                        >
                          <Loader2 size={16} className="animate-spin" />
                        </span>
                      )}
                    </button>
                  </MagneticAction>
                </motion.form>
              )}
            </AnimatePresence>
          </SpotlightSurface>
        </div>
      </div>
      <CopyEmailToast visible={copiedEmail} />
    </section>
  );
}
