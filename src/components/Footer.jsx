import { NavLink } from "react-router-dom";
import { CONTACT } from "../lib/contact";

const NAV_LINKS = [
  { to: "/nosotros", label: "Nosotros" },
  { to: "/proceso", label: "Proceso" },
  { to: "/universidades", label: "Universidades" },
  { to: "/testimonios", label: "Testimonios" },
  { to: "/faq", label: "FAQ" },
  { to: "/contacto", label: "Contacto" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-pitch-700 bg-pitch-900">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <NavLink to="/" className="font-display text-2xl uppercase tracking-wide text-white">
              Lobos<span className="text-gold-400">Sports</span>Academy
            </NavLink>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">
              Conectamos jóvenes futbolistas de Argentina y Latinoamérica con
              becas deportivas y académicas en universidades de Estados Unidos.
            </p>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-gold-400">
              Navegación
            </p>
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <NavLink
                    to={link.to}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-widest text-gold-400">
              Contacto
            </p>
            <ul className="flex flex-col gap-2 text-sm text-white/60">
              <li>WhatsApp: {CONTACT.whatsappDisplay}</li>
              <li>Email: {CONTACT.email}</li>
              <li>
                Instagram:{" "}
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  {CONTACT.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-dashed border-pitch-600 pt-6">
          <p className="text-xs leading-relaxed text-white/40">
            Lobos Sports Academy es una agencia privada de asesoramiento
            deportivo y académico. No somos una entidad migratoria, no
            emitimos visas ni garantizamos la obtención de una beca: acompañamos
            el proceso de evaluación, presentación y contacto con programas
            universitarios en Estados Unidos.
          </p>
          <p className="mt-4 text-xs text-white/30">
            © {year} Lobos Sports Academy. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
