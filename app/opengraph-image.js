import { ImageResponse } from 'next/og';
import { getSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic';
export const alt = 'Tiket bus antarkota';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OgImage() {
  let name = 'Nusantara Trans';
  let tagline = 'Naik bus antarkota, pesan kursi dari rumah.';
  try {
    const s = await getSettings();
    name = s.company_name || name;
    tagline = s.tagline || tagline;
  } catch {
    // database belum siap: pakai nilai bawaan
  }
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#ffb020',
          padding: '72px 80px 0',
          color: '#2a1810',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 108, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3, display: 'flex' }}>{name}</div>
          <div style={{ fontSize: 44, marginTop: 28, maxWidth: 920, lineHeight: 1.25, display: 'flex' }}>{tagline}</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 34, marginBottom: 28 }}>Pilih kursi, bayar, berangkat.</div>
          <div style={{ display: 'flex', height: 36, background: '#2a1810', alignItems: 'center' }}>
            <div style={{ display: 'flex', width: '100%', height: 5, background: 'repeating-linear-gradient(90deg, #2a1810 0, #2a1810 34px, #ffb020 34px, #ffb020 68px)' }} />
          </div>
        </div>
      </div>
    ),
    size,
  );
}
