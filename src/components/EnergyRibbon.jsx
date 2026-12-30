const ITEMS = [
  'KOLEKSI GAME PC TERKURASI',
  'SPESIFIKASI MINIMUM & REKOMENDASI',
  'ASISTEN AI PENGISI DRAF',
  'KELOLA KATALOG REAL-TIME',
  'GALERI ARTWORK RESOLUSI TINGGI',
  'OBSIDIAN CRIMSON STOREFRONT',
];

/**
 * Pita energi horizontal terinspirasi Huggo Tape Template (kinetic marquee
 * yang bereaksi halus terhadap kecepatan scroll, dengan jeda saat hover dan
 * dukungan prefers-reduced-motion).
 */
export default function EnergyRibbon() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className="energy-ribbon" aria-hidden="true">
      <div className="energy-ribbon-track" data-energy-marquee>
        {repeated.map((label, idx) => (
          <span key={`${label}-${idx}`} className="energy-ribbon-item">
            <span className="energy-ribbon-dot" />
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
