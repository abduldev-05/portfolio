'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield,
  ArrowRight,
  ChevronDown,
  Menu,
  X,
  Home,
  Briefcase,
  Cpu,
  BookOpen,
  Mail,
} from 'lucide-react';
import {
  ScrollProgressBar,
  FlipLinkText,
  MagneticAction,
  MOTION_DURATION,
  MOTION_EASE,
  SCROLL_SPRING,
} from '@/components/motion/KineticPrimitives';

interface NavItem {
  label: string;
  href: string;
  sectionId: string | null;
  hasChevron?: boolean;
}

const navItems: NavItem[] = [
  { label: 'Services', href: '/#skills', sectionId: 'skills', hasChevron: true },
  { label: 'Our Work', href: '/#work', sectionId: 'work' },
  { label: 'About', href: '/#about', sectionId: 'about' },
  { label: 'Blog', href: '/blog', sectionId: null },
  { label: 'Contact', href: '/#contact', sectionId: 'contact' },
];

const mobileTabItems = [
  { key: 'hero', label: 'Home', href: '/#hero', sectionId: 'hero', icon: Home },
  { key: 'work', label: 'Work', href: '/#work', sectionId: 'work', icon: Briefcase },
  { key: 'skills', label: 'Skills', href: '/#skills', sectionId: 'skills', icon: Cpu },
  { key: 'blog', label: 'Blog', href: '/blog', sectionId: null, icon: BookOpen },
  { key: 'contact', label: 'Contact', href: '/#contact', sectionId: 'contact', icon: Mail },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showMobileDock, setShowMobileDock] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      setShowMobileDock(pathname !== '/' || y >= 260);

      if (pathname !== '/') {
        setActiveSection('');
        return;
      }

      const scrollPos = y + 180;
      if (scrollPos < 360) {
        setActiveSection('hero');
        return;
      }

      const trackedIds = [
        'about',
        'skills',
        'process',
        'experience',
        'work',
        'faq',
        'contact',
      ];
      let matched = 'hero';
      let bestTop = -1;

      for (const id of trackedIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos && el.offsetTop >= bestTop) {
          bestTop = el.offsetTop;
          matched = id === 'experience' ? 'process' : id;
        }
      }
      setActiveSection(matched);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const navigateTarget = useCallback(
    (sectionId: string | null, href: string) => {
      setMobileMenuOpen(false);
      if (sectionId) {
        if (pathname === '/') {
          if (sectionId === 'hero') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          const el =
            document.getElementById(sectionId) ||
            (sectionId === 'process' ? document.getElementById('experience') : null);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
            return;
          }
        }
        router.push(href);
        return;
      }
      router.push(href);
    },
    [pathname, router]
  );

  const isAdminRoute = pathname?.startsWith('/admin');

  return (
    <>
      <ScrollProgressBar />

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          isScrolled || mobileMenuOpen
            ? 'bg-[#0A0906]/90 backdrop-blur-md border-b border-[#F0ECD8]/[0.07]'
            : 'bg-gradient-to-b from-[#0A0906]/90 via-[#0A0906]/55 to-transparent'
        }`}
      >
        <div className="max-w-[1380px] mx-auto h-16 lg:h-20 px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="AR Growth Lab Home"
            onClick={(e) => {
              setMobileMenuOpen(false);
              if (pathname === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="inline-flex items-center gap-2.5 select-none rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
          >
            <svg
              viewBox="0 0 40 32"
              fill="none"
              aria-hidden="true"
              className="w-8 h-7 text-[#E5B54F] shrink-0"
            >
              <path
                d="M3 27L13.5 5H18.5L23.5 27H18.8L17.6 21.5H10.4L7.8 27H3ZM12.1 17.5H16.8L15.1 10.2L12.1 17.5Z"
                fill="currentColor"
              />
              <path
                d="M20.5 5H29.2C33.4 5 35.8 7.2 35.8 11.1C35.8 14.1 34.1 16.3 31.3 17.1L36.5 27H31.3L26.8 17.8H24.6V27H20.5V5ZM24.6 8.8V14.2H28.7C30.6 14.2 31.6 13.1 31.6 11.5C31.6 9.8 30.6 8.8 28.7 8.8H24.6Z"
                fill="currentColor"
              />
            </svg>
            <span className="font-serif text-[17px] lg:text-[19px] font-medium tracking-tight text-[#F5F2E8] whitespace-nowrap">
              AR Growth Lab
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 px-7 py-2.5 rounded-full bg-[#13110B]/85 border border-[#F0ECD8]/[0.10] shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-md"
          >
            {navItems.map((item) => {
              const isActive =
                item.sectionId && pathname === '/'
                  ? activeSection === item.sectionId
                  : !item.sectionId && pathname.startsWith(item.href);

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTarget(item.sectionId, item.href);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group inline-flex items-center gap-1 font-sans text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] rounded ${
                    isActive
                      ? 'text-[#F5F2E8]'
                      : 'text-[#D8D3C5] hover:text-[#F5F2E8]'
                  }`}
                >
                  <FlipLinkText text={item.label} active={isActive} />
                  {item.hasChevron && (
                    <ChevronDown
                      className="w-3.5 h-3.5 opacity-75 group-hover:opacity-100 transition-opacity"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <Link
              href="/admin"
              aria-label="Admin Console"
              title="Admin Console"
              className="w-8 h-8 rounded-full border border-[#F0ECD8]/[0.08] text-[#B5AFA0]/45 hover:text-[#E5B54F] hover:border-[#D4A843]/50 flex items-center justify-center transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
            >
              <Shield className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
            </Link>

            <MagneticAction strength={4}>
              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTarget('contact', '/#contact');
                }}
                className="group px-5 py-2 rounded-full border border-[#D4A843]/65 bg-[#12100A]/75 hover:bg-[#D4A843]/15 hover:border-[#F0C45A] text-[#E5B54F] font-sans text-[13px] font-medium inline-flex items-center gap-2 transition-all whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight
                  className="w-3.5 h-3.5 transition-transform duration-200 [@media(hover:hover)]:group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </MagneticAction>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-10 h-10 rounded-full border border-[#F0ECD8]/15 bg-[#14120C]/85 text-[#F5F2E8] flex items-center justify-center transition-colors hover:border-[#D4A843]/60 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
              className="lg:hidden bg-[#0E0D09]/98 border-b border-[#D4A843]/20 px-6 py-6"
            >
              <nav aria-label="Mobile menu" className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTarget(item.sectionId, item.href);
                    }}
                    className="py-2 font-sans text-base font-medium text-[#D8D3C5] hover:text-[#E5B54F] transition-colors flex items-center justify-between border-b border-[#F0ECD8]/[0.06]"
                  >
                    <span>{item.label}</span>
                    {item.hasChevron && (
                      <ChevronDown className="w-4 h-4 opacity-70" aria-hidden="true" />
                    )}
                  </a>
                ))}

                <div className="pt-4 flex flex-col gap-3">
                  <a
                    href="/#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTarget('contact', '/#contact');
                    }}
                    className="w-full py-3 px-5 rounded-full border border-[#D4A843]/65 bg-[#12100A] text-[#E5B54F] font-sans text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors hover:bg-[#D4A843]/15"
                  >
                    <span>Let&apos;s Talk</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </a>

                  <Link
                    href="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 px-4 rounded-full border border-[#F0ECD8]/10 bg-[#14120C] text-[#B5AFA0] hover:text-[#E5B54F] font-mono text-xs uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Shield className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>Admin Console</span>
                  </Link>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence>
        {!isAdminRoute && showMobileDock && (
          <motion.nav
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: MOTION_DURATION, ease: MOTION_EASE }}
            aria-label="Mobile bottom navigation"
            className="md:hidden fixed bottom-3 inset-x-3 z-50 rounded-2xl bg-[#18160F]/95 border border-[#D4A843]/25 shadow-[0_12px_36px_rgba(0,0,0,0.75)] px-2 py-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] grid grid-cols-5 items-center"
          >
            {mobileTabItems.map((tab) => {
              const Icon = tab.icon;
              const isActive =
                tab.key === 'blog'
                  ? pathname.startsWith('/blog')
                  : pathname === '/' &&
                    (activeSection === tab.sectionId ||
                      (tab.key === 'hero' &&
                        !['work', 'skills', 'contact'].includes(activeSection)));

              return (
                <button
                  key={tab.key}
                  type="button"
                  aria-label={tab.label}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => navigateTarget(tab.sectionId, tab.href)}
                  className={`relative min-h-[48px] rounded-xl flex flex-col items-center justify-center gap-1 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C060] ${
                    isActive
                      ? 'border-t-2 border-[#D4A843] bg-[radial-gradient(ellipse_at_top,rgba(212,168,67,0.22),transparent_70%)] text-[#F0C060]'
                      : 'border-t-2 border-transparent text-[#B5AFA0]'
                  }`}
                >
                  <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
                  <span className="font-mono text-[10px] leading-none">
                    {tab.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="mobile-active-dot"
                      transition={{
                        type: 'spring',
                        ...SCROLL_SPRING,
                      }}
                      aria-hidden="true"
                      className="w-1.5 h-1.5 rounded-full bg-[#F0C060] shadow-[0_0_8px_rgba(240,192,96,0.85)]"
                    />
                  )}
                </button>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
