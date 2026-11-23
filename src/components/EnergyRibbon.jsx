const ITEMS = [
  'DARK IMMERSIVE PC CATALOG',
  'NESTJS MVC REST API',
  'CURATED 16+ PC TITLES',
  'REALTIME CRUD MANAGEMENT',
  'VERIFIED SYSTEM SPECS',
  'LOCAL WEBP ARTWORK',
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
