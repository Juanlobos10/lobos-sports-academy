import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";

const NAV_LINKS = [
  { to: "/nosotros", label: "Nosotros" },
  { to: "/proceso", label: "Proceso" },
  { to: "/universidades", label: "Universidades" },
  { to: "/testimonios", label: "Testimonios" },
  { to: "/faq", label: "FAQ" },
  { to: "/contacto", label: "Contacto" },
];

const linkClass = ({ isActive }) =>
  `font-mono text-xs uppercase tracking-widest transition-colors ${
    isActive ? "text-gold-400" : "text-white/70 hover:text-white"
  }`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-pitch-700 bg-pitch-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <NavLink to="/" className="flex items-center gap-2">
          <span className="font-display text-2xl uppercase tracking-wide text-white">
            Lobos<span className="text-gold-400">Sports</span>Academy
          </span>
        </NavLink>

        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <NavLink
            to="/contacto"
            className="rounded-sm bg-gold-500 px-5 py-2.5 font-display text-sm uppercase tracking-wide text-pitch-950 transition-colors hover:bg-gold-400"
          >
            Empezar mi proceso
          </NavLink>
        </div>

        <button
          type="button"
          aria-label="Abrir menú"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-white transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-opacity ${open ? "opacity-0" : ""}`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
          />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-pitch-700 bg-pitch-900 px-5 py-4 lg:hidden">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-sm px-3 py-3 font-mono text-sm uppercase tracking-widest ${
                  isActive ? "bg-pitch-800 text-gold-400" : "text-white/70"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/contacto"
            className="mt-2 rounded-sm bg-gold-500 px-3 py-3 text-center font-display text-sm uppercase tracking-wide text-pitch-950"
          >
            Empezar mi proceso
          </NavLink>
        </nav>
      )}
    </header>
  );
}
