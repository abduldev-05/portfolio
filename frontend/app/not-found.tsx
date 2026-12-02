import Link from 'next/link';
import { ArrowLeft, BookOpen, Terminal } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#111008] text-[#B5AFA0] flex items-center justify-center px-4 py-24 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(ellipse 80% 50% at 50% -10%, rgba(212, 168, 67, 0.08), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-xl w-full rounded-2xl bg-[#242219] border border-white/[0.08] p-8 sm:p-12 text-center shadow-[0_24px_60px_rgba(0,0,0,0.7)]">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#111008] border border-white/[0.08] font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4A843] font-medium mb-6">
          <Terminal size={12} className="text-[#D4A843]" />
          <span>System Status · 404</span>
        </div>

        <p className="font-serif font-normal text-7xl sm:text-8xl tracking-tight leading-none mb-4 text-[#F0ECD8]">
          404
        </p>

        <h1 className="font-serif font-normal text-2xl sm:text-3xl text-[#F0ECD8] mb-3">
          Route Not Found in System Index
        </h1>

        <p className="text-xs sm:text-sm text-[#B5AFA0] font-sans leading-relaxed max-w-md mx-auto mb-8">
          The requested endpoint or publication does not exist or has been relocated within the AR Growth Lab architecture.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-b from-[#DFB452] to-[#C89B38] hover:from-[#F0C060] hover:to-[#D4A843] text-[#111008] font-mono text-xs font-bold shadow-md transition-all"
          >
            <ArrowLeft size={14} />
            <span>Return to Portfolio</span>
          </Link>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#111008] text-[#F0ECD8] font-mono text-xs border border-white/[0.08] hover:border-[#D4A843] transition-all"
          >
            <BookOpen size={14} className="text-[#D4A843]" />
            <span>Explore Publications</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
