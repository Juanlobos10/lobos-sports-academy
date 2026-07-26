import { whatsappLink } from "../lib/contact";

const ICON = (
  <svg viewBox="0 0 32 32" fill="currentColor" className="h-6 w-6">
    <path d="M16.004 3C9.376 3 4 8.373 4 15c0 2.31.653 4.47 1.785 6.307L4 29l7.86-1.75A11.93 11.93 0 0 0 16.004 27C22.63 27 28 21.627 28 15S22.63 3 16.004 3Zm6.98 17.11c-.294.827-1.463 1.516-2.394 1.717-.638.135-1.47.243-4.27-.917-3.58-1.48-5.88-5.104-6.06-5.34-.176-.235-1.45-1.93-1.45-3.683 0-1.752.914-2.612 1.24-2.97.294-.323.75-.47 1.19-.47.14 0 .27.007.386.013.34.014.51.033.735.573.294.706 1.01 2.458 1.098 2.638.088.18.147.39.03.626-.11.235-.166.38-.328.585-.166.206-.35.46-.5.618-.166.176-.34.367-.146.72.196.353.868 1.43 1.865 2.316 1.283 1.144 2.365 1.5 2.72 1.667.354.166.56.14.766-.086.206-.226.883-1.03 1.118-1.383.235-.353.47-.294.79-.176.324.117 2.06.97 2.412 1.146.353.176.588.264.676.412.088.147.088.85-.206 1.676Z" />
  </svg>
);

/**
 * Botón flotante de WhatsApp, fijo, visible en todas las páginas.
 */
export function WhatsAppFloatingButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribinos por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-turf-500 text-pitch-950 shadow-lg shadow-black/40 transition-transform hover:scale-105 active:scale-95 sm:bottom-6 sm:right-6"
    >
      {ICON}
    </a>
  );
}

/**
 * Botón grande de WhatsApp para usar dentro del contenido (ej. página de Contacto).
 */
export function WhatsAppInlineButton({ message, className = "" }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-3 rounded-sm bg-turf-500 px-6 py-4 font-display text-lg uppercase tracking-wide text-pitch-950 transition-colors hover:bg-turf-400 ${className}`}
    >
      {ICON}
      Escribinos por WhatsApp
    </a>
  );
}
