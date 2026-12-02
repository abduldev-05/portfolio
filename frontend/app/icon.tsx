import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #242219 0%, #111008 100%)',
          borderRadius: '8px',
          border: '1.5px solid #D4A843',
          color: '#F0C060',
          fontSize: 13,
          fontWeight: 900,
          letterSpacing: '0.06em',
        }}
      >
        AR
      </div>
    ),
    {
      ...size,
    }
  );
}
