import { ImageResponse } from 'next/og';
import { profile } from '@/data/portfolio';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Kalpesh Vala, Software Engineer';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', width: '100%', height: '100%', padding: 86, background: '#fafaf9', color: '#18181b', borderTop: '12px solid #1d4ed8' }}>
      <div style={{ fontSize: 94, fontWeight: 700, letterSpacing: -5 }}>{profile.name}</div>
      <div style={{ marginTop: 12, fontSize: 35, color: '#1d4ed8' }}>{profile.role}</div>
      <div style={{ marginTop: 34, maxWidth: 920, fontSize: 30, color: '#52525b' }}>{profile.description}</div>
    </div>,
    size,
  );
}
