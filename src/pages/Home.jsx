import { NavLink } from "react-router-dom";
import Eyebrow from "../components/Eyebrow";
import Reveal from "../components/Reveal";
import FileCard from "../components/FileCard";
import PlaceholderPhoto from "../components/PlaceholderPhoto";
import { WhatsAppInlineButton } from "../components/WhatsAppButton";

const TRUST_POINTS = [
  {
    label: "EXPEDIENTE — MÉTODO",
    title: "Evaluación deportiva y académica real",
    text: "Analizamos nivel de juego, edad, posición y expediente académico antes de armar cualquier estrategia, sin promesas vacías.",
  },
  {
    label: "EXPEDIENTE — RED",
    title: "Contacto directo con programas universitarios",
    text: "Presentamos el perfil de cada jugador ante cuerpos técnicos y coordinadores de admisión de universidades en Estados Unidos.",
  },
  {
    label: "EXPEDIENTE — ACOMPAÑAMIENTO",
    title: "Proceso guiado de principio a fin",
    text: "Acompañamos cada etapa: perfil, video, contacto con programas y organización de la documentación para el viaje.",
  },
];

const PROCESS_PREVIEW = [
  { n: "01", title: "Evaluación" },
  { n: "02", title: "Perfil y video" },
  { n: "03", title: "Contacto con programas" },
  { n: "04", title: "Visa y viaje" },
];

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-pitch-700 bg-pitch-950">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(184,146,63,0.12),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(105,138,84,0.10),transparent_40%)]" />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-2 lg:items-center lg:py-28">
          <div>
            <Eyebrow>Becas de fútbol en Estados Unidos</Eyebrow>
            <h1 className="mt-4 font-display text-5xl uppercase leading-[0.95] tracking-wide text-white sm:text-6xl lg:text-7xl">
              Tu próximo partido
              <br />
              se juega en <span className="text-gold-400">campus</span>
              <br />
              americano.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">
              Ayudamos a jóvenes futbolistas de Argentina y Latinoamérica a
              conseguir becas deportivas y académicas en universidades de
              Estados Unidos, con un proceso ordenado y acompañado de punta a
              punta.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <NavLink
                to="/contacto"
                className="inline-flex items-center justify-center rounded-sm bg-gold-500 px-7 py-4 font-display text-lg uppercase tracking-wide text-pitch-950 transition-colors hover:bg-gold-400"
              >
                Empezar mi proceso
              </NavLink>
              <WhatsAppInlineButton message="Hola, quiero información sobre las becas de fútbol." />
            </div>
          </div>

          <Reveal>
            <div className="relative">
              <PlaceholderPhoto
                src="/images/hero/hero-asesor.jpg"
                alt="Foto del asesor de Lobos Sports Academy"
                label="Foto del asesor / fundador — plano medio, cancha o campus de fondo"
                ratio="aspect-[3/4]"
                className="w-full"
              />
              <div className="absolute inset-x-0 bottom-0 border-t-2 border-dashed border-gold-500 bg-pitch-950/85 p-4 backdrop-blur">
                <p className="font-mono text-[11px] uppercase tracking-widest text-gold-400">
                  Expediente — Asesor
                </p>
                <p className="mt-1 font-display text-xl uppercase text-white">
                  [Nombre del asesor]
                </p>
                <p className="font-mono text-xs uppercase tracking-wide text-white/60">
                  Rol: [Completar...] · Base: [Ciudad, País]
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PUNTOS DE CONFIANZA */}
      <section className="border-b border-pitch-700 bg-pitch-900">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <Reveal>
            <Eyebrow>Por qué Lobos Sports Academy</Eyebrow>
          </Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            {TRUST_POINTS.map((point, i) => (
              <Reveal key={point.title} delay={i * 100}>
                <FileCard label={point.label} title={point.title}>
                  {point.text}
                </FileCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RESUMEN PROCESO */}
      <section className="border-b border-pitch-700 bg-pitch-950">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <div>
                <Eyebrow>Cómo funciona</Eyebrow>
                <h2 className="mt-3 font-display text-3xl uppercase tracking-wide text-white sm:text-4xl">
                  El proceso, en 4 etapas
                </h2>
              </div>
            </Reveal>
            <Reveal>
              <NavLink
                to="/proceso"
                className="font-mono text-xs uppercase tracking-widest text-gold-400 hover:text-gold-300"
              >
                Ver proceso completo →
              </NavLink>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_PREVIEW.map((step, i) => (
              <Reveal key={step.n} delay={i * 80}>
                <div className="border-t-2 border-dashed border-turf-500 bg-pitch-800/60 p-5">
                  <p className="font-mono text-xs uppercase tracking-widest text-turf-400">
                    Paso {step.n}
                  </p>
                  <p className="mt-2 font-display text-xl uppercase text-white">
                    {step.title}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RESUMEN UNIVERSIDADES */}
      <section className="bg-pitch-900">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <Reveal>
              <div>
                <Eyebrow>Destinos</Eyebrow>
                <h2 className="mt-3 font-display text-3xl uppercase tracking-wide text-white sm:text-4xl">
                  Universidades y campus
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/60">
                  Aulas, gimnasios, dormitorios y canchas: así se ve el día a
                  día en los campus con los que trabajamos.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <NavLink
                to="/universidades"
                className="font-mono text-xs uppercase tracking-widest text-gold-400 hover:text-gold-300"
              >
                Ver galería completa →
              </NavLink>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {["canchas", "dormitorios", "aulas"].map((cat, i) => (
              <Reveal key={cat} delay={i * 80}>
                <PlaceholderPhoto
                  src={`/images/universidades/${cat}/${cat}-preview.jpg`}
                  alt={`Vista previa de ${cat}`}
                  label={`Foto de ${cat} del campus`}
                  tag={cat}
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
