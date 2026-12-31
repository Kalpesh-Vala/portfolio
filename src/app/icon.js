import { ImageResponse } from 'next/og';

export const size = { width: 48, height: 48 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', background: '#18181b', color: '#fafaf9', borderRadius: 8, fontSize: 23, fontWeight: 700 }}>
      KV
    </div>,
    size,
  );
}
