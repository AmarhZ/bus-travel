'use client';

import Link from 'next/link';

export default function Error({ reset }) {
  return (
    <main id="konten" className="page-pad">
      <div className="container state-page">
        <h1>Halaman gagal dimuat</h1>
        <p className="lead">Terjadi gangguan saat mengambil data. Pesanan Anda tidak berubah. Coba muat ulang, atau kembali ke beranda.</p>
        <div className="state-actions">
          <button type="button" className="btn" onClick={() => reset()}>
            Coba lagi
          </button>
          <Link href="/" className="btn ghost">
            Ke beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
