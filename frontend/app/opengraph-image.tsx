import { ImageResponse } from 'next/og';

export const alt = 'Abdul Rehman — AR Growth Lab';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '58px 72px',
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
                letterSpacing: '0.18em',
                color: '#D4A843',
              }}
            >
              AR GROWTH LAB
            </span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              display: 'flex',
              fontSize: 28,
              fontWeight: 600,
              letterSpacing: '0.01em',
              color: '#B5AFA0',
            }}
          >
            Abdul Rehman
          </div>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: '-0.03em',
              color: '#F0ECD8',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'baseline' }}>
              <span>Engineering</span>
              <span
                style={{
                  color: '#D4A843',
                  marginLeft: 16,
                  marginRight: 16,
                }}
              >
                intelligence
              </span>
              <span>into</span>
            </div>
            <div style={{ display: 'flex' }}>real-world systems.</div>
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
          <span style={{ color: '#B5AFA0', letterSpacing: '0.03em' }}>
            Next.js · FastAPI · AI Systems · Data Science
          </span>
          <span
            style={{
              color: '#D4A843',
              fontWeight: 700,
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
