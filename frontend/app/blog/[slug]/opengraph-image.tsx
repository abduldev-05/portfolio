import { ImageResponse } from 'next/og';
import { getBlogPost } from '@/lib/api';
import { fallbackBlogPosts, type BlogPostItem } from '@/lib/data';

export const alt = 'AR Growth Lab — Writing';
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
  const post: BlogPostItem | null =
    (await getBlogPost(resolved.slug)) ??
    fallbackBlogPosts.find((item) => item.slug === resolved.slug) ??
    null;

  const title = truncateText(
    post?.title || 'Engineering Notes & Technical Writing',
    105
  );
  const category =
    Array.isArray(post?.tags) && post.tags.length > 0
      ? post.tags[0]
      : 'Engineering';
  const readTime = post?.readTime || 8;
  const excerpt = truncateText(
    post?.excerpt ||
      'Practical notes on web platforms, data systems, and applied AI.',
    120
  );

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
              AR Growth Lab · Writing
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontSize: 16,
              color: '#B5AFA0',
            }}
          >
            <span style={{ color: '#D4A843', fontWeight: 600 }}>{category}</span>
            <span>·</span>
            <span>{readTime} min read</span>
          </div>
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
              fontSize: 48,
              fontWeight: 800,
              lineHeight: 1.16,
              letterSpacing: '-0.03em',
              color: '#F0ECD8',
            }}
          >
            {title}
          </div>

          <div
            style={{
              display: 'flex',
              fontSize: 22,
              lineHeight: 1.45,
              color: '#B5AFA0',
            }}
          >
            {excerpt}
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
              color: '#F0ECD8',
              fontWeight: 700,
              letterSpacing: '0.02em',
            }}
          >
            Abdul Rehman
          </span>
          <span
            style={{
              color: '#D4A843',
              fontWeight: 600,
              letterSpacing: '0.06em',
            }}
          >
            Karachi, PK
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
