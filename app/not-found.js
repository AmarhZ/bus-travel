import Link from 'next/link';
import { getSettings } from '@/lib/settings';
import { SiteFooter, SiteHeader } from '@/components/SiteChrome';

export const metadata = { title: 'Halaman tidak ditemukan', robots: { index: false } };

export default async function NotFound() {
  let settings = null;
  try {
    settings = await getSettings();
  } catch {
    // database belum siap: tampilkan versi sederhana
  }
  const body = (
    <main id="konten" className="page-pad">
      <div className="container state-page">
        <h1>Halaman tidak ditemukan</h1>
        <p className="lead">Alamat yang Anda buka tidak ada, atau jadwalnya sudah tidak tersedia.</p>
        <div className="state-actions">
          <Link href="/#jadwal" className="btn">
            Lihat jadwal
          </Link>
          <Link href="/cek" className="btn ghost">
            Cek pesanan
          </Link>
        </div>
      </div>
    </main>
  );
  if (!settings) return body;
  return (
    <>
      <SiteHeader name={settings.company_name} logo={settings.logo_url} />
      {body}
      <SiteFooter settings={settings} />
    </>
  );
}
