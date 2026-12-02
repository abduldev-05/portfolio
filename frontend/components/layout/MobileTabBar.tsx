'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Home, User, Briefcase, BookOpen, Mail } from 'lucide-react';

export default function MobileTabBar() {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const handleTab = (key: 'home' | 'about' | 'work' | 'blog' | 'contact') => {
    if (key === 'home') {
      if (pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        router.push('/');
      }
    } else if (key === 'about') {
      if (pathname === '/') {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push('/#about');
      }
    } else if (key === 'work') {
      if (pathname === '/') {
        document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push('/#work');
      }
    } else if (key === 'blog') {
      router.push('/blog');
    } else if (key === 'contact') {
      if (pathname === '/') {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        router.push('/#contact');
      }
    }
  };

  const isHomeActive = pathname === '/';
  const isBlogActive = pathname?.startsWith('/blog');

  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 pb-[env(safe-area-inset-bottom)] bg-[#111008]/95 backdrop-blur-xl border-t border-white/[0.08] shadow-lg"
    >
      <div className="grid grid-cols-5 h-14 items-center">
        <button
          type="button"
          aria-label="Home"
          onClick={() => handleTab('home')}
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            isHomeActive ? 'text-[#D4A843] font-semibold' : 'text-[#B5AFA0] hover:text-[#F0ECD8]'
          }`}
        >
          <Home size={18} />
          <span className="font-mono text-[10px]">Home</span>
        </button>

        <button
          type="button"
          aria-label="About"
          onClick={() => handleTab('about')}
          className="flex flex-col items-center justify-center gap-1 text-[#B5AFA0] hover:text-[#F0ECD8] transition-colors"
        >
          <User size={18} />
          <span className="font-mono text-[10px]">About</span>
        </button>

        <button
          type="button"
          aria-label="Work"
          onClick={() => handleTab('work')}
          className="flex flex-col items-center justify-center gap-1 text-[#B5AFA0] hover:text-[#F0ECD8] transition-colors"
        >
          <Briefcase size={18} />
          <span className="font-mono text-[10px]">Work</span>
        </button>

        <button
          type="button"
          aria-label="Blog"
          onClick={() => handleTab('blog')}
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            isBlogActive ? 'text-[#D4A843] font-semibold' : 'text-[#B5AFA0] hover:text-[#F0ECD8]'
          }`}
        >
          <BookOpen size={18} />
          <span className="font-mono text-[10px]">Blog</span>
        </button>

        <button
          type="button"
          aria-label="Contact"
          onClick={() => handleTab('contact')}
          className="flex flex-col items-center justify-center gap-1 text-[#B5AFA0] hover:text-[#F0ECD8] transition-colors"
        >
          <Mail size={18} />
          <span className="font-mono text-[10px]">Contact</span>
        </button>
      </div>
    </nav>
  );
}
