import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Work from '@/components/sections/Work';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import FAQ from '@/components/sections/FAQ';
import Contact from '@/components/sections/Contact';
import SectionDivider from '@/components/ui/SectionDivider';
import LiquidRailNav from '@/components/layout/LiquidRailNav';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

function JsonLd() {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Abdul Rehman Tahir',
    url: 'https://abdulrehman.dev',
    image: 'https://abdulrehman.dev/images/profile.jpg',
    jobTitle: 'Founder & Lead Full-Stack / AI Systems Engineer',
    email: 'officialargrowthlab@gmail.com',
    telephone: '+923498295647',
    worksFor: {
      '@type': 'Organization',
      name: 'AR Growth Lab',
      url: 'https://argrowthlab.com',
    },
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Iqra University — Bachelor of Science in Computer Science (BSCS)',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'NED Academy (PITP) — Python & Next.js Engineering Certifications',
      },
    ],
    description:
      'BS in Computer Science (BSCS) undergraduate at Iqra University in Karachi, Pakistan & Founder of AR Growth Lab. Engineering full-stack Next.js 16 platforms, FastAPI backends, data science pipelines, and agentic AI workflows.',
    knowsAbout: [
      'Full-Stack Web Development',
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS',
      'Agentic AI',
      'RAG Pipelines',
      'FastAPI',
      'Python 3.13',
      'Data Science',
      'Machine Learning',
      'PostgreSQL',
      'SQLAlchemy 2.0',
    ],
    sameAs: [
      'https://github.com/abdulrehman',
      'https://linkedin.com/in/abdulrehman',
      'https://twitter.com/abdulrehman_dev',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Karachi',
      addressRegion: 'Sindh',
      addressCountry: 'PK',
    },
  };

  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AR Growth Lab',
    url: 'https://argrowthlab.com',
    logo: 'https://abdulrehman.dev/images/profile.jpg',
    founder: {
      '@type': 'Person',
      name: 'Abdul Rehman Tahir',
    },
    description:
      'Engineering practice in Karachi, Pakistan specializing in Web Development, Data Science, AI Automation, and Custom Business Dashboards.',
    email: 'officialargrowthlab@gmail.com',
    telephone: '+923498295647',
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'technical consulting',
      email: 'officialargrowthlab@gmail.com',
      telephone: '+923498295647',
      availableLanguage: ['English', 'Urdu'],
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Karachi',
      addressRegion: 'Sindh',
      addressCountry: 'PK',
    },
    areaServed: ['PK', 'AE', 'GB', 'US', 'Global'],
    serviceType: [
      'Full-Stack Web Development',
      'Agentic AI Automation Systems',
      'Data Science & Analytics Dashboards',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Abdul Rehman Tahir — AR Growth Lab',
    url: 'https://abdulrehman.dev',
    author: {
      '@type': 'Person',
      name: 'Abdul Rehman Tahir',
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://abdulrehman.dev/blog?search={search_term_string}',
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}

export default async function Home() {
  return (
    <main id="main-content" className="bg-[var(--bg-canvas)] text-[var(--text-primary)] relative min-h-screen">
      <JsonLd />
      <LiquidRailNav />
      <div className="relative z-10">
        <Hero />
        <SectionDivider index="01" label="PROFILE & PHILOSOPHY" />
        <About />
        <SectionDivider index="02" label="SELECTED WORK" />
        <Work />
        <SectionDivider index="03" label="CAPABILITIES" />
        <Skills />
        <SectionDivider index="04" label="PROCESS & TIMELINE" />
        <Experience />
        <SectionDivider index="05" label="INQUIRIES" />
        <FAQ />
        <SectionDivider index="06" label="CONNECT" />
        <Contact />
      </div>
    </main>
  );
}
