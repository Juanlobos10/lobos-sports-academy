/**
 * Tarjeta estilo "ficha de expediente/scouting": borde superior punteado
 * dorado + etiqueta monoespaciada (ej. "EXPEDIENTE 01", "FILE — CAMPUS").
 */
export default function FileCard({ label, title, children, className = "" }) {
  return (
    <div
      className={`relative border-t-2 border-dashed border-gold-500 bg-pitch-800/60 p-6 ${className}`}
    >
      {label && (
        <p className="mb-3 font-mono text-xs uppercase tracking-widest text-gold-400">
          {label}
        </p>
      )}
      {title && (
        <h3 className="mb-2 font-display text-2xl uppercase tracking-wide text-white">
          {title}
        </h3>
      )}
      <div className="text-sm leading-relaxed text-white/70">{children}</div>
    </div>
  );
}
