'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ArrowUp, ArrowUpRight, Copy, Check } from 'lucide-react';
import { trackResumeDownload } from '@/lib/api';
import { useSiteSettings } from '@/lib/settings-context';
import KarachiClock from '@/components/ui/KarachiClock';
import { useCopyEmail, CopyEmailToast } from '@/components/ui/CopyEmailToast';
import {
  OutlineFillDisplay,
  FlipLinkText,
  MagneticAction,
} from '@/components/motion/KineticPrimitives';

const navLinks = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Process', href: '/#process' },
  { label: 'Blog', href: '/blog' },
  { label: 'Admin Console', href: '/admin' },
];

export default function Footer() {
  const pathname = usePathname();
  const router = useRouter();
  const { settings } = useSiteSettings();

  const displayName = settings.name || 'Abdul Rehman';
  const companyName = settings.company || 'AR Growth Lab';
  const githubUrl = settings.githubUrl || 'https://github.com/abdulrehman';
  const linkedinUrl =
    settings.linkedinUrl || 'https://linkedin.com/in/abdulrehman';
  const resumeUrl = settings.resumeUrl || '/cv.pdf';
  const emailAddress = settings.email || 'officialargrowthlab@gmail.com';
  const { copied: copiedEmail, copyEmail: handleCopyEmail } = useCopyEmail(
    emailAddress,
    2200
  );

  const handleHeadlineClick = () => {
    if (pathname === '/') {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    router.push('/#contact');
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[#F0ECD8]/[0.12] bg-[#0D0C08] pt-20 pb-28 md:pb-12 text-[#B5AFA0]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col items-start gap-4">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#D4A843]">
            AVAILABLE FOR PROJECTS &amp; ROLES
          </span>

          <button
            type="button"
            onClick={handleHeadlineClick}
            className="text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] rounded-lg"
          >
            <OutlineFillDisplay text="BUILD SOMETHING REAL." />
          </button>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${emailAddress}`}
              className="font-mono text-xs text-[#B5AFA0] [@media(hover:hover)]:hover:text-[#F0C060] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] rounded"
            >
              {emailAddress}
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label={
                copiedEmail ? 'Email copied to clipboard' : 'Copy email'
              }
              className={`min-h-[34px] px-3 rounded-full border font-mono text-[11px] inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                copiedEmail
                  ? 'bg-[#D4A843] border-[#F0C060] text-[#111008] font-medium'
                  : 'bg-[#14120C] border-[#D4A843]/35 text-[#F0ECD8] [@media(hover:hover)]:hover:border-[#F0C060]'
              }`}
            >
              {copiedEmail ? (
                <>
                  <Check size={12} strokeWidth={2} aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy
                    size={12}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className="text-[#D4A843]"
                  />
                  <span>Copy email</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#F0ECD8]/[0.12] grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-4">
            <p className="font-sans text-sm text-[#F0ECD8]">
              <span className="font-serif text-[#D4A843] mr-1.5">AR&reg;</span>
              Web apps, data tools, and practical AI systems built at AR Growth Lab.
            </p>
          </div>

          <div className="md:col-span-4 space-y-3">
            <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-[#D4A843]">
              Navigation
            </span>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="group min-h-[36px] inline-flex items-center font-mono text-xs text-[#B5AFA0] [@media(hover:hover)]:hover:text-[#F0ECD8] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] rounded"
                  >
                    <FlipLinkText text={item.label} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-4 md:flex md:flex-col md:items-end">
            <div className="flex flex-wrap md:justify-end gap-2">
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 rounded-lg bg-[#18160F] border border-[#F0ECD8]/[0.16] font-mono text-xs text-[#F0ECD8] inline-flex items-center gap-1.5 [@media(hover:hover)]:hover:border-[#D4A843]/75 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
              >
                <span>GitHub</span>
                <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] px-3 rounded-lg bg-[#18160F] border border-[#F0ECD8]/[0.16] font-mono text-xs text-[#F0ECD8] inline-flex items-center gap-1.5 [@media(hover:hover)]:hover:border-[#D4A843]/75 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={resumeUrl}
                download
                onClick={() => trackResumeDownload()}
                className="min-h-[40px] px-3 rounded-lg bg-[#18160F] border border-[#F0ECD8]/[0.16] font-mono text-xs text-[#F0ECD8] inline-flex items-center gap-1.5 [@media(hover:hover)]:hover:border-[#D4A843]/75 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
              >
                <span>Download CV</span>
              </a>
            </div>

            <MagneticAction strength={4}>
              <button
                type="button"
                onClick={handleBackToTop}
                className="min-h-[44px] px-4 rounded-xl bg-[#242219] border border-[#D4A843]/35 text-[#F0C060] font-mono text-xs uppercase tracking-[0.08em] inline-flex items-center gap-2 transition-colors cursor-pointer [@media(hover:hover)]:hover:border-[#F0C060] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
              >
                <span>Back to Top</span>
                <ArrowUp size={14} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </MagneticAction>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#F0ECD8]/[0.08] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-mono text-[11px] tabular-nums-strict text-[#B5AFA0]">
            &copy; {new Date().getFullYear()} {displayName} &bull; {companyName}. All rights reserved.
          </p>
          <KarachiClock />
        </div>
      </div>
      <CopyEmailToast visible={copiedEmail} />
    </footer>
  );
}
