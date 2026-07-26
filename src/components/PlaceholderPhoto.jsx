import { useState } from "react";

/**
 * Muestra una imagen de /public/images/... y si el archivo todavía no existe
 * (404 en el <img>), cae a un placeholder visual con ícono de cámara y el
 * texto de qué foto va ahí, para no romper el layout.
 */
export default function PlaceholderPhoto({
  src,
  alt,
  label,
  ratio = "aspect-[4/3]",
  className = "",
  tag,
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-sm border border-pitch-600 bg-pitch-800 ${ratio} ${className}`}
    >
      {!failed && (
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      )}

      {failed && (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-pitch-800 to-pitch-900 p-4 text-center">
          <CameraIcon className="h-8 w-8 text-pitch-500" />
          <p className="max-w-[85%] font-mono text-[11px] uppercase tracking-wide text-pitch-500">
            {label || alt}
          </p>
        </div>
      )}

      {tag && (
        <span className="absolute left-2 top-2 rounded-sm border border-gold-500/40 bg-pitch-950/80 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-gold-400">
          {tag}
        </span>
      )}
    </div>
  );
}

function CameraIcon({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" />
      <circle cx="12" cy="13" r="3.5" />
    </svg>
  );
}
