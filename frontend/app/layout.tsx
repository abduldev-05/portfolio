import type { Metadata, Viewport } from 'next';
import { Playfair_Display, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackToTop from '@/components/ui/BackToTop';
import AnalyticsTracker from '@/components/analytics/AnalyticsTracker';
import Preloader from '@/components/ui/Preloader';
import LiveRouteSync from '@/components/layout/LiveRouteSync';
import { SiteSettingsProvider } from '@/lib/settings-context';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#111008',
  colorScheme: 'dark',
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'Abdul Rehman | AI Engineer & Full-Stack Developer — AR Growth Lab',
    template: '%s | Abdul Rehman — AR Growth Lab',
  },

  description:
    'Abdul Rehman is an AI Systems & Full-Stack Software Engineer based in Karachi, Pakistan, and founder of AR Growth Lab. Specializing in autonomous multi-agent architectures, Next.js 16 platforms, FastAPI services, and production machine learning workflows.',

  keywords: [
    'Abdul Rehman',
    'AR Growth Lab',
    'Argrowth Lab',
    'Abdul Rehman Tahir',
    'AI Engineer Karachi',
    'Agentic AI Karachi',
    'Full Stack Developer Karachi',
    'Next.js 16 Developer',
    'FastAPI Developer',
    'Python Developer Pakistan',
    'Data Science Karachi',
    'Karachi Pakistan',
    'Iqra University BSCS',
    'GIAIC Agentic AI',
    'Portfolio',
  ],

  authors: [{ name: 'Abdul Rehman', url: 'https://abdulrehman.dev' }],
  creator: 'Abdul Rehman',
  publisher: 'AR Growth Lab',

  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://abdulrehman.dev',
    siteName: 'Abdul Rehman — AR Growth Lab',
    title: 'Abdul Rehman | AI Engineer & Full-Stack Developer — AR Growth Lab',
    description:
      'AI Systems & Full-Stack Software Engineer based in Karachi, Pakistan. Founder of AR Growth Lab engineering production Next.js 16 platforms, autonomous agents, and predictive ML systems.',
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Abdul Rehman | AI Engineer & Full-Stack Developer — AR Growth Lab',
    description:
      'AI Systems & Full-Stack Software Engineer based in Karachi, Pakistan. Founder of AR Growth Lab.',
    creator: '@abdulrehman_dev',
    site: '@argrowthlab',
  },

  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#D4A843' },
    ],
  },

  manifest: '/manifest.json',

  alternates: {
    canonical: 'https://abdulrehman.dev',
    languages: {
      'en-US': 'https://abdulrehman.dev',
    },
  },

  category: 'technology',
};

const serviceWorkerScript = `
  if ('serviceWorker' in navigator) {
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.port === '3000') {
      navigator.serviceWorker.getRegistrations().then(function(regs) {
        for (var i = 0; i < regs.length; i++) {
          regs[i].unregister();
        }
      });
      if ('caches' in window) {
        caches.keys().then(function(keys) {
          for (var j = 0; j < keys.length; j++) {
            caches.delete(keys[j]);
          }
        });
      }
    } else {
      window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js?v=ar-portfolio-v54-hero-carousel-orbit-tune').then(function(reg) {
          reg.update();
        }).catch(function() {});
      });
    }
  }
`;

const rootJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://abdulrehman.dev/#person',
      name: 'Abdul Rehman Tahir',
      url: 'https://abdulrehman.dev',
      image: 'https://abdulrehman.dev/images/profile.jpg',
      jobTitle: 'Founder & Lead AI / Full-Stack Engineer',
      worksFor: {
        '@type': 'Organization',
        '@id': 'https://abdulrehman.dev/#organization',
        name: 'AR Growth Lab',
        url: 'https://argrowthlab.com',
      },
      alumniOf: [
        {
          '@type': 'EducationalOrganization',
          name: 'Iqra University — Bachelor of Science in Computer Science (BSCS)',
        },
      ],
      knowsAbout: [
        'Next.js 16',
        'React 19',
        'TypeScript',
        'FastAPI',
        'Python 3.13',
        'Agentic AI',
        'Data Science',
        'PostgreSQL',
      ],
      sameAs: [
        'https://github.com/rehman349',
        'https://github.com/abdulrehman',
        'https://linkedin.com/in/abdulrehman',
        'https://twitter.com/abdulrehman_dev',
      ],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Karachi',
        addressCountry: 'PK',
      },
    },
    {
      '@type': 'Organization',
      '@id': 'https://abdulrehman.dev/#organization',
      name: 'AR Growth Lab',
      url: 'https://argrowthlab.com',
      email: 'officialargrowthlab@gmail.com',
      logo: 'https://abdulrehman.dev/images/profile.jpg',
      founder: {
        '@id': 'https://abdulrehman.dev/#person',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Karachi',
        addressCountry: 'PK',
      },
      description:
        'Engineering practice specializing in Web Development, Data Science, AI Automation, and Custom Business Dashboards.',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${playfair.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(rootJsonLd) }}
        />
      </head>
      <body className="bg-[var(--bg-canvas)] text-[var(--text-primary)] font-sans antialiased overflow-x-clip w-full max-w-[100vw] pb-16 md:pb-0">
        <SiteSettingsProvider>
          <Preloader />
          <LiveRouteSync />
          <AnalyticsTracker />
          <Navbar />
          {children}
          <Footer />
          <BackToTop />
        </SiteSettingsProvider>
        <script dangerouslySetInnerHTML={{ __html: serviceWorkerScript }} />
      </body>
    </html>
  );
}