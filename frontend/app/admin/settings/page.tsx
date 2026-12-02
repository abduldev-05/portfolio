'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  User,
  FileText,
  Globe,
  Layers,
  Save,
  Upload,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  type LucideIcon,
} from 'lucide-react';
import {
  defaultSiteSettings,
  type SiteSettingsData,
  type SiteMetricItem,
  type SiteSkillCategory,
  type ExperienceItem,
} from '@/lib/data';
import { getSiteSettings, getAdminHeaders } from '@/lib/api';
import { useSiteSettings } from '@/lib/settings-context';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

type TabKey = 'personal' | 'about' | 'contact' | 'skills_experience';

export default function AdminSettingsPage() {
  const router = useRouter();
  const { setSettings: setGlobalSettings, refreshSettings } = useSiteSettings();
  const [form, setForm] = useState<SiteSettingsData>(defaultSiteSettings);
  const [activeTab, setActiveTab] = useState<TabKey>('personal');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [skillInputMap, setSkillInputMap] = useState<Record<number, string>>({});

  useEffect(() => {
    getSiteSettings()
      .then((data) => {
        if (data && typeof data === 'object') {
          setForm((prev) => ({
            ...prev,
            ...data,
            bioParagraphs:
              Array.isArray(data.bioParagraphs) && data.bioParagraphs.length > 0
                ? data.bioParagraphs
                : prev.bioParagraphs,
            metrics:
              Array.isArray(data.metrics) && data.metrics.length > 0
                ? data.metrics
                : prev.metrics,
            skills:
              Array.isArray(data.skills) && data.skills.length > 0
                ? data.skills
                : prev.skills,
            experience:
              Array.isArray(data.experience) && data.experience.length > 0
                ? data.experience
                : prev.experience,
          }));
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });
  }, []);

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const handleField = <K extends keyof SiteSettingsData>(key: K, value: SiteSettingsData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSaveAll = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(`${API_BASE}/settings`, {
        method: 'PUT',
        cache: 'no-store',
        headers: getAdminHeaders(),
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.detail || json.message || 'Failed to save site settings');
      }
      if (json.data) {
        setForm(json.data);
        setGlobalSettings(json.data);
      }
      await refreshSettings();
      router.refresh();
      showToast('success', 'All profile & site settings saved and synced live!');
    } catch (err: any) {
      showToast('error', err?.message || 'Could not save settings. Check your admin session.');
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingPhoto(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('type', 'profile');
      const res = await fetch('/api/upload', {
        method: 'POST',
        cache: 'no-store',
        body: fd,
      });
      const json = await res.json();
      if (!res.ok || json.status !== 'success') {
        throw new Error(json.message || 'Profile photo upload failed');
      }
      const nextUrl = json.avatarUrl || json.imageUrl || '/images/profile.jpg';
      setForm((prev) => ({ ...prev, avatarUrl: nextUrl }));
      router.refresh();
      showToast('success', 'Profile portrait uploaded! Click Save All Changes to publish.');
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to upload profile photo');
    } finally {
      setUploadingPhoto(false);
      e.target.value = '';
    }
  };

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCv(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('type', 'resume');
      const res = await fetch('/api/upload', {
        method: 'POST',
        cache: 'no-store',
        body: fd,
      });
      const json = await res.json();
      if (!res.ok || json.status !== 'success') {
        throw new Error(json.message || 'Resume PDF upload failed');
      }
      const nextUrl = json.resumeUrl || '/cv.pdf';
      setForm((prev) => ({ ...prev, resumeUrl: nextUrl }));
      router.refresh();
      showToast('success', 'CV PDF (/cv.pdf) replaced! Click Save All Changes to finalize.');
    } catch (err: any) {
      showToast('error', err?.message || 'Failed to upload CV PDF');
    } finally {
      setUploadingCv(false);
      e.target.value = '';
    }
  };

  const updateBioParagraph = (idx: number, val: string) => {
    const updated = [...form.bioParagraphs];
    updated[idx] = val;
    handleField('bioParagraphs', updated);
  };

  const addBioParagraph = () => {
    handleField('bioParagraphs', [...form.bioParagraphs, '']);
  };

  const removeBioParagraph = (idx: number) => {
    if (form.bioParagraphs.length <= 1) return;
    handleField(
      'bioParagraphs',
      form.bioParagraphs.filter((_, i) => i !== idx)
    );
  };

  const updateMetric = (idx: number, patch: Partial<SiteMetricItem>) => {
    const updated = form.metrics.map((m, i) => (i === idx ? { ...m, ...patch } : m));
    handleField('metrics', updated);
  };

  const updateSkillCategory = (idx: number, patch: Partial<SiteSkillCategory>) => {
    const updated = form.skills.map((cat, i) => (i === idx ? { ...cat, ...patch } : cat));
    handleField('skills', updated);
  };

  const addSkillCategory = () => {
    handleField('skills', [
      ...form.skills,
      {
        label: 'New Domain',
        tag: 'Core Specialization',
        description: 'Key engineering capabilities and production frameworks.',
        skills: ['TypeScript', 'Python'],
      },
    ]);
  };

  const removeSkillCategory = (idx: number) => {
    handleField(
      'skills',
      form.skills.filter((_, i) => i !== idx)
    );
  };

  const addSkillTag = (catIdx: number) => {
    const raw = (skillInputMap[catIdx] || '').trim();
    if (!raw) return;
    const cat = form.skills[catIdx];
    if (!cat.skills.includes(raw)) {
      updateSkillCategory(catIdx, { skills: [...cat.skills, raw] });
    }
    setSkillInputMap((prev) => ({ ...prev, [catIdx]: '' }));
  };

  const removeSkillTag = (catIdx: number, tagIdx: number) => {
    const cat = form.skills[catIdx];
    updateSkillCategory(catIdx, {
      skills: cat.skills.filter((_, i) => i !== tagIdx),
    });
  };

  const updateExperienceItem = (idx: number, patch: Partial<ExperienceItem>) => {
    const updated = form.experience.map((exp, i) => (i === idx ? { ...exp, ...patch } : exp));
    handleField('experience', updated);
  };

  const addExperienceItem = () => {
    const nextNum = String(form.experience.length + 1).padStart(2, '0');
    handleField('experience', [
      ...form.experience,
      {
        id: nextNum,
        period: '2025 — Present',
        company: 'New Organization',
        role: 'Lead Systems Engineer',
        type: 'Full-Time · Karachi, PK',
        badge: 'Active',
        slug: `milestone-${Date.now()}`,
        description: 'Key responsibilities and architectural achievements.',
        bullets: ['Engineered scalable production systems'],
        tech: ['Next.js', 'FastAPI', 'Python'],
      },
    ]);
  };

  const removeExperienceItem = (idx: number) => {
    handleField(
      'experience',
      form.experience.filter((_, i) => i !== idx)
    );
  };

  const tabs: { id: TabKey; label: string; icon: LucideIcon }[] = [
    { id: 'personal', label: '1. Personal & Hero Info', icon: User },
    { id: 'about', label: '2. About, Portrait & CV', icon: FileText },
    { id: 'contact', label: '3. Contact & Social Links', icon: Globe },
    { id: 'skills_experience', label: '4. Skills & Experience', icon: Layers },
  ];

  const inputClass =
    'w-full rounded-xl bg-[#111008] border border-white/[0.08] focus:border-[#D4A843] px-4 py-3 text-sm text-white placeholder-[#B5AFA0] outline-none transition-colors';
  const labelClass =
    'block font-mono text-[11px] uppercase tracking-widest text-[#B5AFA0] mb-1.5 font-semibold';

  return (
    <main className="min-h-screen bg-[#111008] text-[#B5AFA0] pt-20 pb-28 px-4 sm:px-6 md:px-12 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Link
                href="/admin"
                className="font-mono text-xs text-[#D4A843] hover:underline"
              >
                ← Back to Dashboard
              </Link>
              <span className="text-[#D4A843]">/</span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#B5AFA0]">
                Site &amp; Profile CMS
              </span>
            </div>
            <h1 className="font-serif font-extrabold text-2xl sm:text-3xl md:text-4xl text-white">
              Profile &amp; Site Settings
            </h1>
            <p className="text-[#B5AFA0] text-xs sm:text-sm mt-1">
              Update your identity, degree/semester, bio, portrait photo, CV PDF, contact info, skills, and experience timeline.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#D4A843]/40 bg-[#242219] text-[#B5AFA0] hover:text-white hover:border-[#D4A843] font-mono text-xs transition-colors"
            >
              <span>View Live Site</span>
              <ExternalLink size={13} />
            </Link>
            <button
              type="button"
              onClick={() => handleSaveAll()}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-b from-[#DFB452] to-[#C89B38] text-[#111008] font-mono font-semibold hover:brightness-110 text-xs font-bold border border-[#D4A843] hover:bg-[#242219] hover:shadow-[0_0_24px_rgba(212, 168, 67,0.5)] disabled:opacity-50 transition-all cursor-pointer"
            >
              {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
              <span>{saving ? 'Saving...' : 'Save All Changes'}</span>
            </button>
          </div>
        </div>

        {toast && (
          <div
            className={`mb-6 p-4 rounded-xl border flex items-center gap-3 ${
              toast.type === 'success'
                ? 'bg-[#242219] border-[#10B981]/50 text-[#10B981]'
                : 'bg-red-500/10 border-red-500/40 text-red-400'
            }`}
          >
            {toast.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span className="font-mono text-xs sm:text-sm font-semibold">{toast.message}</span>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-8 border-b border-white/[0.08] pb-4">
          {tabs.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs transition-all cursor-pointer ${
                  active
                    ? 'bg-gradient-to-b from-[#DFB452] to-[#C89B38] text-[#111008] font-bold shadow-[0_0_20px_rgba(212, 168, 67,0.35)]'
                    : 'bg-[#242219] text-[#B5AFA0] border border-white/[0.08] hover:border-[#D4A843] hover:text-white'
                }`}
              >
                <Icon size={14} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="space-y-4 animate-pulse">
            <div className="h-48 rounded-2xl bg-[#242219] border border-white/[0.08]" />
            <div className="h-48 rounded-2xl bg-[#242219] border border-white/[0.08]" />
          </div>
        ) : (
          <form onSubmit={handleSaveAll} className="space-y-8">
            {activeTab === 'personal' && (
              <div className="bg-[#242219] border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="border-b border-white/[0.08] pb-4">
                  <h2 className="font-serif font-bold text-xl text-white">
                    Identity &amp; Hero Configuration
                  </h2>
                  <p className="text-[#B5AFA0] text-xs mt-1">
                    Controls the Navbar brand, Hero section headline, role title, academic status, and availability badge.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Full Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => handleField('name', e.target.value)}
                      className={inputClass}
                      placeholder="Abdul Rehman"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Primary Role Title</label>
                    <input
                      type="text"
                      value={form.role}
                      onChange={(e) => handleField('role', e.target.value)}
                      className={inputClass}
                      placeholder="Full-Stack & AI Systems Engineer"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Degree / Semester</label>
                    <input
                      type="text"
                      value={form.degree}
                      onChange={(e) => handleField('degree', e.target.value)}
                      className={inputClass}
                      placeholder="BSCS — 5th Semester"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Agency / Company Name</label>
                    <input
                      type="text"
                      value={form.company}
                      onChange={(e) => handleField('company', e.target.value)}
                      className={inputClass}
                      placeholder="AR Growth Lab"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Hero Display Headline</label>
                    <input
                      type="text"
                      value={form.headline}
                      onChange={(e) => handleField('headline', e.target.value)}
                      className={inputClass}
                      placeholder="Hi, I'm Abdul Rehman"
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Availability Badge Text</label>
                    <input
                      type="text"
                      value={form.availabilityText}
                      onChange={(e) => handleField('availabilityText', e.target.value)}
                      className={inputClass}
                      placeholder="Available for Full-Stack & AI Engineering"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 rounded-xl bg-[#111008] text-white border border-white/[0.08]">
                  <div>
                    <p className="font-serif font-bold text-sm text-white">
                      Live Availability Status Indicator
                    </p>
                    <p className="text-xs text-[#B5AFA0]">
                      Displays the pulsing emerald status dot across Hero, Profile Card, and Footer.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleField('available', !form.available)}
                    className={`px-4 py-2 rounded-full font-mono text-xs font-bold border transition-all cursor-pointer ${
                      form.available
                        ? 'bg-[#10B981]/20 border-[#10B981] text-[#10B981]'
                        : 'bg-[#242219] border-white/[0.08] text-[#B5AFA0]'
                    }`}
                  >
                    {form.available ? '● AVAILABLE (ONLINE)' : '○ BUSY / BOOKED'}
                  </button>
                </div>

                <div>
                  <label className={labelClass}>Hero Subtitle &amp; Executive Summary</label>
                  <textarea
                    rows={3}
                    value={form.subtitle}
                    onChange={(e) => handleField('subtitle', e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>About Section Tagline</label>
                  <input
                    type="text"
                    value={form.tagline}
                    onChange={(e) => handleField('tagline', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>
            )}

            {activeTab === 'about' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-[#242219] border border-white/[0.08] rounded-2xl p-6 space-y-5">
                    <div className="border-b border-white/[0.08] pb-3">
                      <h2 className="font-serif font-bold text-lg text-white">
                        Profile Portrait Medallion &amp; Card Image
                      </h2>
                      <p className="text-[#B5AFA0] text-xs mt-0.5">
                        Updates both the Preloader orbital medallion and the About 3D portrait card.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                      <div className="relative w-24 h-24 rounded-full p-[3px] bg-gradient-to-b from-[#F0C060]/60 via-[#F0ECD8] to-white shadow-[0_0_28px_rgba(212, 168, 67,0.28)] flex-shrink-0">
                        <div className="relative w-full h-full rounded-full overflow-hidden bg-[#111008] text-white">
                          <Image
                            src={form.avatarUrl || '/images/profile.jpg'}
                            alt={form.name}
                            fill
                            sizes="96px"
                            className="object-cover object-top"
                          />
                        </div>
                        <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-[#10B981] border-2 border-white" />
                      </div>

                      <div className="relative w-24 h-32 rounded-xl overflow-hidden border border-[#D4A843]/40 bg-[#111008] text-white flex-shrink-0">
                        <Image
                          src={form.avatarUrl || '/images/profile.jpg'}
                          alt={form.name}
                          fill
                          sizes="96px"
                          className="object-cover object-top"
                        />
                      </div>

                      <div className="flex-1 min-w-[200px] space-y-3">
                        <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-b from-[#DFB452] to-[#C89B38] text-[#111008] font-mono font-semibold hover:brightness-110 text-xs font-bold cursor-pointer hover:bg-[#242219] transition-all">
                          {uploadingPhoto ? (
                            <Loader2 size={14} className="animate-spin" />
                          ) : (
                            <Upload size={14} />
                          )}
                          <span>{uploadingPhoto ? 'Uploading...' : 'Upload New Photo'}</span>
                          <input
                            type="file"
                            accept="image/png,image/jpeg,image/jpg,image/webp"
                            onChange={handlePhotoUpload}
                            className="hidden"
                          />
                        </label>
                        <div>
                          <label className={labelClass}>Avatar URL Path</label>
                          <input
                            type="text"
                            value={form.avatarUrl}
                            onChange={(e) => handleField('avatarUrl', e.target.value)}
                            className={inputClass}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#242219] border border-white/[0.08] rounded-2xl p-6 space-y-5 flex flex-col justify-between">
                    <div>
                      <div className="border-b border-white/[0.08] pb-3 mb-4">
                        <h2 className="font-serif font-bold text-lg text-white">
                          Resume / CV PDF Document (`/cv.pdf`)
                        </h2>
                        <p className="text-[#B5AFA0] text-xs mt-0.5">
                          Upload a new PDF file to directly replace `/cv.pdf` across Navbar, Hero, and Footer.
                        </p>
                      </div>

                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-3">
                          <label className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gradient-to-b from-[#DFB452] to-[#C89B38] text-[#111008] font-mono font-semibold hover:brightness-110 text-xs font-bold cursor-pointer hover:bg-[#242219] transition-all">
                            {uploadingCv ? (
                              <Loader2 size={14} className="animate-spin" />
                            ) : (
                              <Upload size={14} />
                            )}
                            <span>{uploadingCv ? 'Uploading PDF...' : 'Upload / Replace CV (.pdf)'}</span>
                            <input
                              type="file"
                              accept=".pdf,application/pdf"
                              onChange={handleCvUpload}
                              className="hidden"
                            />
                          </label>

                          <a
                            href={form.resumeUrl || '/cv.pdf'}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#D4A843]/40 bg-[#111008] text-white text-[#D4A843] font-mono text-xs hover:border-[#D4A843] transition-colors"
                          >
                            <span>Preview Current CV</span>
                            <ExternalLink size={13} />
                          </a>
                        </div>

                        <div>
                          <label className={labelClass}>Resume / CV Path</label>
                          <input
                            type="text"
                            value={form.resumeUrl}
                            onChange={(e) => handleField('resumeUrl', e.target.value)}
                            className={inputClass}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#242219] border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-5">
                  <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
                    <div>
                      <h2 className="font-serif font-bold text-lg text-white">
                        About Bio Paragraphs
                      </h2>
                      <p className="text-[#B5AFA0] text-xs mt-0.5">
                        Narrative paragraphs rendered inside the Architectural Philosophy card.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={addBioParagraph}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#242219] border border-[#D4A843]/50 text-white font-mono text-xs hover:border-[#D4A843] cursor-pointer"
                    >
                      <Plus size={13} />
                      <span>Add Paragraph</span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    {form.bioParagraphs.map((para, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <label className={labelClass}>Paragraph #{idx + 1}</label>
                          {form.bioParagraphs.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeBioParagraph(idx)}
                              className="text-red-400 hover:text-red-300 font-mono text-xs inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 size={12} />
                              <span>Remove</span>
                            </button>
                          )}
                        </div>
                        <textarea
                          rows={3}
                          value={para}
                          onChange={(e) => updateBioParagraph(idx, e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#242219] border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-5">
                  <div className="border-b border-white/[0.08] pb-4">
                    <h2 className="font-serif font-bold text-lg text-white">
                      About Highlight &amp; Metric Counters
                    </h2>
                    <p className="text-[#B5AFA0] text-xs mt-0.5">
                      Customize the key metrics displayed in the About section.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {form.metrics.map((metric, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-[#111008] text-white border border-white/[0.08] grid grid-cols-2 gap-3"
                      >
                        <div>
                          <label className={labelClass}>Metric Label</label>
                          <input
                            type="text"
                            value={metric.label}
                            onChange={(e) => updateMetric(idx, { label: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Display Value</label>
                          <input
                            type="text"
                            value={metric.value}
                            onChange={(e) => updateMetric(idx, { value: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Counter Number</label>
                          <input
                            type="number"
                            value={metric.numericValue ?? 0}
                            onChange={(e) =>
                              updateMetric(idx, { numericValue: Number(e.target.value) })
                            }
                            className={inputClass}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Counter Suffix</label>
                          <input
                            type="text"
                            value={metric.suffix ?? ''}
                            onChange={(e) => updateMetric(idx, { suffix: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="bg-[#242219] border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-6">
                <div className="border-b border-white/[0.08] pb-4">
                  <h2 className="font-serif font-bold text-xl text-white">
                    Direct Contact &amp; Social Profiles
                  </h2>
                  <p className="text-[#B5AFA0] text-xs mt-1">
                    Synced across the Hero social bar, Contact section cards, and Footer links.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className={labelClass}>Direct Email Address</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => handleField('email', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Phone / WhatsApp Display Number</label>
                    <input
                      type="text"
                      value={form.phone}
                      onChange={(e) => handleField('phone', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>WhatsApp Direct Link (`wa.me`)</label>
                    <input
                      type="url"
                      value={form.whatsapp}
                      onChange={(e) => handleField('whatsapp', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Location &amp; Base</label>
                    <input
                      type="text"
                      value={form.location}
                      onChange={(e) => handleField('location', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>GitHub Profile URL</label>
                    <input
                      type="url"
                      value={form.githubUrl}
                      onChange={(e) => handleField('githubUrl', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>LinkedIn Profile URL</label>
                    <input
                      type="url"
                      value={form.linkedinUrl}
                      onChange={(e) => handleField('linkedinUrl', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>X / Twitter Profile URL</label>
                    <input
                      type="url"
                      value={form.twitterUrl}
                      onChange={(e) => handleField('twitterUrl', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label className={labelClass}>Instagram URL</label>
                    <input
                      type="url"
                      value={form.instagramUrl}
                      onChange={(e) => handleField('instagramUrl', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className={labelClass}>Agency / Official Website URL</label>
                    <input
                      type="url"
                      value={form.websiteUrl}
                      onChange={(e) => handleField('websiteUrl', e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'skills_experience' && (
              <div className="space-y-8">
                <div className="bg-[#242219] border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between flex-wrap gap-3 border-b border-white/[0.08] pb-4">
                    <div>
                      <h2 className="font-serif font-bold text-xl text-white">
                        Technical Skills &amp; Domain Categories
                      </h2>
                      <p className="text-[#B5AFA0] text-xs mt-1">
                        Add, edit, or remove skill categories and individual technology tags.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={addSkillCategory}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#242219] border border-[#D4A843]/50 text-white font-mono text-xs hover:border-[#D4A843] cursor-pointer"
                    >
                      <Plus size={14} />
                      <span>Add Skill Category</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {form.skills.map((cat, catIdx) => (
                      <div
                        key={catIdx}
                        className="p-5 rounded-xl bg-[#111008] text-white border border-white/[0.08] space-y-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs text-[#D4A843] font-bold">
                            Category #{catIdx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeSkillCategory(catIdx)}
                            className="text-red-400 hover:text-red-300 font-mono text-xs inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 size={12} />
                            <span>Remove</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className={labelClass}>Category Name</label>
                            <input
                              type="text"
                              value={cat.label}
                              onChange={(e) =>
                                updateSkillCategory(catIdx, { label: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Badge Tag</label>
                            <input
                              type="text"
                              value={cat.tag}
                              onChange={(e) =>
                                updateSkillCategory(catIdx, { tag: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>Description</label>
                          <textarea
                            rows={2}
                            value={cat.description}
                            onChange={(e) =>
                              updateSkillCategory(catIdx, { description: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label className={labelClass}>Skills in this Category</label>
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {cat.skills.map((skillName, tagIdx) => (
                              <span
                                key={tagIdx}
                                className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-md bg-[#242219] border border-white/[0.08] text-white"
                              >
                                <span>{skillName}</span>
                                <button
                                  type="button"
                                  onClick={() => removeSkillTag(catIdx, tagIdx)}
                                  className="text-[#B5AFA0] hover:text-red-400 cursor-pointer"
                                >
                                  ×
                                </button>
                              </span>
                            ))}
                          </div>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={skillInputMap[catIdx] || ''}
                              onChange={(e) =>
                                setSkillInputMap((prev) => ({
                                  ...prev,
                                  [catIdx]: e.target.value,
                                }))
                              }
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  e.preventDefault();
                                  addSkillTag(catIdx);
                                }
                              }}
                              placeholder="Add skill tag (e.g. PyTorch)..."
                              className={inputClass}
                            />
                            <button
                              type="button"
                              onClick={() => addSkillTag(catIdx)}
                              className="px-4 py-2 rounded-xl bg-[#242219] border border-[#D4A843]/50 text-white font-mono text-xs hover:border-[#D4A843] cursor-pointer"
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#242219] border border-white/[0.08] rounded-2xl p-6 sm:p-8 space-y-6">
                  <div className="flex items-center justify-between flex-wrap gap-3 border-b border-white/[0.08] pb-4">
                    <div>
                      <h2 className="font-serif font-bold text-xl text-white">
                        Experience &amp; Education Timeline
                      </h2>
                      <p className="text-[#B5AFA0] text-xs mt-1">
                        Manage professional milestones, certifications, and academic timeline entries.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={addExperienceItem}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#242219] border border-[#D4A843]/50 text-white font-mono text-xs hover:border-[#D4A843] cursor-pointer"
                    >
                      <Plus size={14} />
                      <span>Add Timeline Milestone</span>
                    </button>
                  </div>

                  <div className="space-y-6">
                    {form.experience.map((exp, expIdx) => (
                      <div
                        key={exp.id || expIdx}
                        className="p-5 sm:p-6 rounded-xl bg-[#111008] text-white border border-white/[0.08] space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-[#D4A843] font-bold">
                            Milestone #{expIdx + 1} — {exp.company}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeExperienceItem(expIdx)}
                            className="text-red-400 hover:text-red-300 font-mono text-xs inline-flex items-center gap-1 cursor-pointer"
                          >
                            <Trash2 size={12} />
                            <span>Remove Milestone</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                          <div>
                            <label className={labelClass}>Company / Institution</label>
                            <input
                              type="text"
                              value={exp.company}
                              onChange={(e) =>
                                updateExperienceItem(expIdx, { company: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Role / Certification Title</label>
                            <input
                              type="text"
                              value={exp.role}
                              onChange={(e) =>
                                updateExperienceItem(expIdx, { role: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Period (e.g. 2024 — Present)</label>
                            <input
                              type="text"
                              value={exp.period}
                              onChange={(e) =>
                                updateExperienceItem(expIdx, { period: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Type / Location</label>
                            <input
                              type="text"
                              value={exp.type}
                              onChange={(e) =>
                                updateExperienceItem(expIdx, { type: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Status Badge</label>
                            <input
                              type="text"
                              value={exp.badge}
                              onChange={(e) =>
                                updateExperienceItem(expIdx, { badge: e.target.value })
                              }
                              className={inputClass}
                            />
                          </div>
                          <div>
                            <label className={labelClass}>Tech Stack (Comma-separated)</label>
                            <input
                              type="text"
                              value={(exp.tech || []).join(', ')}
                              onChange={(e) =>
                                updateExperienceItem(expIdx, {
                                  tech: e.target.value
                                    .split(',')
                                    .map((s) => s.trim())
                                    .filter(Boolean),
                                })
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div>
                          <label className={labelClass}>Overview Description</label>
                          <textarea
                            rows={2}
                            value={exp.description}
                            onChange={(e) =>
                              updateExperienceItem(expIdx, { description: e.target.value })
                            }
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label className={labelClass}>
                            Key Achievements / Bullets (One per line)
                          </label>
                          <textarea
                            rows={4}
                            value={(exp.bullets || []).join('\n')}
                            onChange={(e) =>
                              updateExperienceItem(expIdx, {
                                bullets: e.target.value
                                  .split('\n')
                                  .map((line) => line.trim())
                                  .filter(Boolean),
                              })
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="fixed bottom-4 left-4 right-4 z-40 pointer-events-none">
              <div className="max-w-6xl mx-auto flex justify-end">
                <div className="pointer-events-auto bg-[#242219]/95 backdrop-blur-md border border-white/[0.12] rounded-full p-2 pl-5 shadow-[0_20px_50px_rgba(3, 4, 7,0.9)] flex items-center gap-4">
                  <span className="font-mono text-xs text-[#B5AFA0] hidden sm:inline">
                    Live Portfolio CMS · Instant Sync
                  </span>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-b from-[#DFB452] to-[#C89B38] text-[#111008] font-mono font-semibold hover:brightness-110 text-xs font-bold border border-[#D4A843] hover:bg-[#242219] hover:shadow-[0_0_24px_rgba(212, 168, 67,0.55)] disabled:opacity-50 transition-all cursor-pointer"
                  >
                    {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                    <span>{saving ? 'Saving Changes...' : 'Save All Changes'}</span>
                  </button>
                </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}