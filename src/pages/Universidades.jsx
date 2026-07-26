import { useState } from "react";
import Eyebrow from "../components/Eyebrow";
import Reveal from "../components/Reveal";
import PlaceholderPhoto from "../components/PlaceholderPhoto";

const CATEGORIES = [
  { key: "todas", label: "Todas" },
  { key: "aulas", label: "Aulas" },
  { key: "gimnasios", label: "Gimnasios" },
  { key: "dormitorios", label: "Dormitorios" },
  { key: "cafeterias", label: "Cafeterías" },
  { key: "canchas", label: "Canchas" },
];

// 3 placeholders por categoría, listos para reemplazar por fotos reales.
const ITEMS = CATEGORIES.filter((c) => c.key !== "todas").flatMap((cat) =>
  [1, 2, 3].map((n) => ({
    id: `${cat.key}-${n}`,
    category: cat.key,
    categoryLabel: cat.label,
    src: `/images/universidades/${cat.key}/${cat.key}-${n}.jpg`,
    label: `Foto de ${cat.label.toLowerCase()} #${n} del campus`,
  }))
);

export default function Universidades() {
  const [active, setActive] = useState("todas");

  const filtered =
    active === "todas" ? ITEMS : ITEMS.filter((item) => item.category === active);

  return (
    <div>
      <section className="border-b border-pitch-700 bg-pitch-950">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <Eyebrow>Destinos</Eyebrow>
            <h1 className="mt-3 font-display text-4xl uppercase tracking-wide text-white sm:text-5xl">
              Universidades
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
              Un vistazo al día a día en los campus con los que trabajamos:
              aulas, gimnasios, dormitorios, cafeterías y canchas.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-pitch-900">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
          {/* FILTROS */}
          <Reveal>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setActive(cat.key)}
                  className={`rounded-sm border px-4 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${
                    active === cat.key
                      ? "border-gold-500 bg-gold-500 text-pitch-950"
                      : "border-pitch-600 text-white/60 hover:border-gold-500/60 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </Reveal>

          {/* GALERÍA */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <Reveal key={item.id} delay={(i % 6) * 60}>
                <PlaceholderPhoto
                  src={item.src}
                  alt={item.label}
                  label={item.label}
                  tag={item.categoryLabel}
                  ratio="aspect-[4/3]"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
