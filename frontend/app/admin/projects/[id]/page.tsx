'use client';

import { useEffect, useState, useRef } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { Plus, X, Upload, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAdminHeaders } from '@/lib/api';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api/v1';

const CATEGORIES = [
  'Full Stack & AI',
  'Agentic AI & NLP',
  'Data Science & Algorithms',
  'Systems & Backend Engineering',
];

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      if (file.type === 'image/svg+xml') {
        resolve(String(reader.result));
        return;
      }
      const img = new window.Image();
      img.onerror = () => resolve(String(reader.result));
      img.onload = () => {
        const maxW = 1400;
        const maxH = 900;
        let { width, height } = img;
        if (width > maxW || height > maxH) {
          const ratio = Math.min(maxW / width, maxH / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/webp', 0.86));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export default function EditProjectPage() {
  const { id } = useParams();
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [techInput, setTechInput] = useState('');
  const [notFound, setNotFound] = useState(false);

  const [form, setForm] = useState({
    title: '',
    slug: '',
    description: '',
    longDesc: '',
    category: 'Full Stack & AI',
    imageUrl: '',
    liveUrl: '',
    githubUrl: '',
    tech: [] as string[],
    featured: false,
    published: true,
    order: 0,
  });

  useEffect(() => {
    if (!id) return;
    fetch(`${API_BASE}/projects/id/${id}`, {
      headers: getAdminHeaders(),
      cache: 'no-store',
    })
      .then((r) => r.json())
      .then((data) => {
        if (!data?.data) {
          setNotFound(true);
          setLoading(false);
          return;
        }
        const p = data.data;
        const parsedTech = Array.isArray(p.tech)
          ? p.tech
          : typeof p.tech === 'string'
          ? p.tech.split(',').map((s: string) => s.trim()).filter(Boolean)
          : [];
        setForm({
          title: p.title || '',
          slug: p.slug || '',
          description: p.description || '',
          longDesc: p.longDesc || p.long_desc || '',
          category: p.category || 'Full Stack & AI',
          imageUrl: p.imageUrl || p.image_url || '',
          liveUrl: p.liveUrl || p.live_url || '',
          githubUrl: p.githubUrl || p.github_url || '',
          tech: parsedTech,
          featured: Boolean(p.featured),
          published: Boolean(p.published),
          order: p.order || 0,
        });
        setLoading(false);
      })
      .catch(() => {
        setNotFound(true);
        setLoading(false);
      });
  }, [id]);

  const handleCoverFile = async (file: File | null | undefined) => {
    if (!file) return;
    setUploadingImage(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        cache: 'no-store',
        body: fd,
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.url) {
        setForm((f) => ({ ...f, imageUrl: data.url }));
      } else {
        const dataUrl = await compressImageToDataUrl(file);
        setForm((f) => ({ ...f, imageUrl: dataUrl }));
      }
    } catch {
      try {
        const dataUrl = await compressImageToDataUrl(file);
        setForm((f) => ({ ...f, imageUrl: dataUrl }));
      } catch (e: any) {
        setError(e?.message || 'Failed to upload image file');
      }
    } finally {
      setUploadingImage(false);
    }
  };

  const addTech = () => {
    const trimmed = techInput.trim();
    if (!trimmed) return;
    const pieces = trimmed
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    const merged = Array.from(new Set([...form.tech, ...pieces]));
    setForm((f) => ({ ...f, tech: merged }));
    setTechInput('');
  };

  const removeTech = (t: string) => {
    setForm((f) => ({ ...f, tech: f.tech.filter((item) => item !== t) }));
  };

  const handleTechKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTech();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const pendingTech = techInput
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
    const mergedTech = Array.from(new Set([...form.tech, ...pendingTech]));

    if (!form.title || !form.slug || !form.description) {
      setError('Title, slug, and description are required');
      return;
    }
    if (mergedTech.length === 0) {
      setError('Add at least one technology');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/projects/${id}`, {
        method: 'PUT',
        cache: 'no-store',
        headers: getAdminHeaders(),
        body: JSON.stringify({
          ...form,
          tech: mergedTech,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || data.message || 'Failed to update');
      setForm((f) => ({ ...f, tech: mergedTech }));
      setTechInput('');
      router.refresh();
      setSuccess('Project updated successfully');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const inputClass =
    'bg-[#111008] border border-[#D4A843]/25 text-[#F0ECD8] placeholder-[#B5AFA0]/50 focus:outline-none focus:border-[#F0C060] w-full rounded-xl px-4 py-3.5 text-sm font-mono transition-all duration-200';
  const labelClass =
    'text-[#D4A843] font-mono text-xs uppercase tracking-widest mb-2 block font-semibold';

  if (loading) {
    return (
      <main className="min-h-screen bg-[#111008] text-[#B5AFA0] pt-24 pb-20 px-5 sm:px-8 md:px-12 lg:px-24">
        <div className="max-w-3xl mx-auto space-y-4 animate-pulse">
          <div className="h-4 w-24 bg-[#242219] rounded" />
          <div className="h-10 w-64 bg-[#242219] rounded" />
          <div className="h-48 bg-[#242219] rounded-2xl border border-[#D4A843]/20" />
        </div>
      </main>
    );
  }

  if (notFound) {
    return (
      <main className="min-h-screen bg-[#111008] text-[#B5AFA0] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#D4A843] font-serif text-5xl mb-4">404</p>
          <p className="text-[#B5AFA0] font-mono text-sm mb-6">Project not found</p>
          <Link
            href="/admin/projects"
            className="bg-gradient-to-b from-[#DFB452] to-[#C89B38] text-[#111008] px-6 py-3 rounded-lg text-sm font-bold"
          >
            Back to Projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#111008] text-[#B5AFA0] pt-24 pb-20 px-5 sm:px-8 md:px-12 lg:px-24">
      <div className="max-w-3xl mx-auto">
        <div className="mb-10">
          <Link
            href="/admin/projects"
            className="text-[#B5AFA0] hover:text-[#D4A843] font-mono text-xs transition-colors mb-3 block"
          >
            &larr; Projects
          </Link>
          <h1 className="font-serif font-normal text-3xl sm:text-4xl text-[#F0ECD8]">
            Edit Project
          </h1>
          <p className="text-[#B5AFA0] font-mono text-xs mt-1">{form.title}</p>
        </div>

        <AnimatePresence>
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 p-4 bg-[#242219] border border-[#D4A843] rounded-xl"
            >
              <p className="text-[#F0C060] font-mono text-sm font-semibold">&check; {success}</p>
            </motion.div>
          )}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 p-4 bg-[#242219] border border-[#D4A843] rounded-xl"
            >
              <p className="text-[#F0C060] font-mono text-sm">{error}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="bg-[#242219] border border-[#D4A843]/20 rounded-2xl p-6 space-y-5">
            <h2 className="text-[#F0ECD8] font-serif text-lg border-b border-white/[0.08] pb-3">
              Basic Info
            </h2>
            <div>
              <label className={labelClass}>Project Title *</label>
              <input
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                required
                className={inputClass}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Slug *</label>
                <input
                  value={form.slug}
                  onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Category *</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className={inputClass}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-[#111008] text-[#F0ECD8]">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass}>Short Description *</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                required
                className={`${inputClass} resize-none`}
              />
            </div>
            <div>
              <label className={labelClass}>Detailed Description</label>
              <textarea
                rows={5}
                value={form.longDesc}
                onChange={(e) => setForm((f) => ({ ...f, longDesc: e.target.value }))}
                className={`${inputClass} resize-none`}
              />
            </div>
          </div>

          <div className="bg-[#242219] border border-[#D4A843]/20 rounded-2xl p-6 space-y-5">
            <h2 className="text-[#F0ECD8] font-serif text-lg border-b border-white/[0.08] pb-3">
              Project Cover Image
            </h2>

            <div>
              <label className={labelClass}>Upload Cover Image</label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={(e) => handleCoverFile(e.target.files?.[0])}
                className="hidden"
              />
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={uploadingImage}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111008] border border-[#D4A843]/35 hover:border-[#F0C060] text-[#F0ECD8] font-mono text-xs cursor-pointer"
                >
                  <Upload size={14} className="text-[#D4A843]" />
                  <span>{uploadingImage ? 'Uploading...' : 'Select Image File'}</span>
                </button>
                {form.imageUrl && (
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, imageUrl: '' }))}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#111008] border border-white/[0.1] text-[#B5AFA0] hover:text-[#F0ECD8] font-mono text-xs cursor-pointer"
                  >
                    <Trash2 size={13} />
                    <span>Clear</span>
                  </button>
                )}
              </div>
            </div>

            <div>
              <label className={labelClass}>Or Image URL Path</label>
              <input
                value={form.imageUrl}
                onChange={(e) => setForm((f) => ({ ...f, imageUrl: e.target.value }))}
                className={inputClass}
              />
            </div>
          </div>

          <div className="bg-[#242219] border border-[#D4A843]/20 rounded-2xl p-6 space-y-5">
            <h2 className="text-[#F0ECD8] font-serif text-lg border-b border-white/[0.08] pb-3">
              Technologies &amp; Links
            </h2>

            <div>
              <label className={labelClass}>Add Technologies *</label>
              <div className="flex gap-2">
                <input
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  onKeyDown={handleTechKeyDown}
                  placeholder="Next.js 16, FastAPI, Python..."
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={addTech}
                  className="px-4 py-3 rounded-xl bg-[#D4A843] text-[#111008] font-mono text-xs font-bold shrink-0 cursor-pointer"
                >
                  <Plus size={16} />
                </button>
              </div>
              {form.tech.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {form.tech.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#111008] border border-[#D4A843]/30 font-mono text-xs text-[#F0ECD8]"
                    >
                      <span>{t}</span>
                      <button
                        type="button"
                        onClick={() => removeTech(t)}
                        className="text-[#B5AFA0] hover:text-[#F0C060] cursor-pointer"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Live Demo URL</label>
                <input
                  value={form.liveUrl}
                  onChange={(e) => setForm((f) => ({ ...f, liveUrl: e.target.value }))}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>GitHub Repository URL</label>
                <input
                  value={form.githubUrl}
                  onChange={(e) => setForm((f) => ({ ...f, githubUrl: e.target.value }))}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Link
              href="/admin/projects"
              className="px-6 py-3.5 rounded-xl bg-[#242219] border border-[#D4A843]/25 text-[#F0ECD8] font-mono text-xs"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="px-8 py-3.5 rounded-xl bg-gradient-to-b from-[#DFB452] to-[#C89B38] hover:from-[#F0C060] hover:to-[#D4A843] text-[#111008] font-mono text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
