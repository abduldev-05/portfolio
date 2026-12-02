import { ImageResponse } from 'next/og';
import { getProjectBySlug } from '@/lib/api';
import { fallbackProjects } from '@/lib/data';

export const alt = 'AR Growth Lab — Engineering Case Study';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

function truncateText(value: string, maxLength: number): string {
  const cleaned = value.trim();
  if (cleaned.length <= maxLength) return cleaned;
  return `${cleaned.slice(0, maxLength - 3).trimEnd()}...`;
}

export default async function Image({
  params,
}: {
  params: { slug: string } | Promise<{ slug: string }>;
}) {
  const resolved = await Promise.resolve(params);
  const project =
    (await getProjectBySlug(resolved.slug)) ??
    fallbackProjects.find((item) => item.slug === resolved.slug) ??
    fallbackProjects[0];

  const category = project.category || 'Engineering';
  const title = truncateText(project.title || 'Engineering Case Study', 84);
  const summary = truncateText(
    project.description ||
      'Production full-stack and AI system built at AR Growth Lab.',
    115
  );
  const topTech = (
    project.technologies?.length ? project.technologies : project.tech || []
  ).slice(0, 3);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 72px',
          background: '#0A0906',
          border: '1px solid rgba(212, 168, 67, 0.45)',
          position: 'relative',
          overflow: 'hidden',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: -150,
            right: -120,
            width: 560,
            height: 560,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(212, 168, 67, 0.22) 0%, rgba(240, 192, 96, 0.06) 45%, transparent 72%)',
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '9px 18px',
              borderRadius: 999,
              border: '1px solid rgba(212, 168, 67, 0.45)',
              background: '#111008',
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: '#D4A843',
              }}
            />
            <span
              style={{
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#D4A843',
              }}
            >
              {category}
            </span>
          </div>

          {project.year && (
            <span
              style={{
                fontSize: 16,
                fontWeight: 600,
                color: '#B5AFA0',
                letterSpacing: '0.08em',
              }}
            >
              {project.year}
            </span>
          )}
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            maxWidth: 1020,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 52,
              fontWeight: 800,
              lineHeight: 1.14,
              letterSpacing: '-0.03em',
              color: '#F0ECD8',
            }}
          >
            {title}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 23,
              lineHeight: 1.45,
              color: '#B5AFA0',
            }}
          >
            {summary}
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 4 }}>
            {topTech.map((tag) => (
              <div
                key={tag}
                style={{
                  display: 'flex',
                  padding: '9px 18px',
                  borderRadius: 8,
                  background: '#18160F',
                  border: '1px solid rgba(212, 168, 67, 0.35)',
                  color: '#F0ECD8',
                  fontSize: 16,
                  fontWeight: 600,
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            paddingTop: 24,
            borderTop: '1px solid rgba(212, 168, 67, 0.25)',
            fontSize: 18,
          }}
        >
          <span
            style={{
              color: '#D4A843',
              fontWeight: 700,
              letterSpacing: '0.04em',
            }}
          >
            AR Growth Lab · Case Study
          </span>
          <span style={{ color: '#B5AFA0', letterSpacing: '0.04em' }}>
            Abdul Rehman
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
