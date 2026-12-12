export default function Loading() {
  return (
    <main id="konten" className="page-pad" aria-busy="true">
      <div className="container">
        <div role="status" className="loading-block">
          <span className="spinner" aria-hidden="true" />
          Memuat halaman...
        </div>
      </div>
    </main>
  );
}
