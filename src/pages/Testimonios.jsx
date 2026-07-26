import Eyebrow from "../components/Eyebrow";
import Reveal from "../components/Reveal";
import PlaceholderPhoto from "../components/PlaceholderPhoto";

const TESTIMONIOS = [1, 2, 3, 4, 5, 6].map((n) => ({
  id: n,
  quote: "[Completar...] Cita textual del testimonio del jugador o familia.",
  name: "[Nombre Apellido]",
  meta: "[Posición] · [Universidad / Programa] · [País de origen]",
  photo: `/images/testimonios/testimonio-${n}.jpg`,
}));

export default function Testimonios() {
  return (
    <div>
      <section className="border-b border-pitch-700 bg-pitch-950">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <Eyebrow>Casos</Eyebrow>
            <h1 className="mt-3 font-display text-4xl uppercase tracking-wide text-white sm:text-5xl">
              Testimonios
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
              Fichas de jugadores que pasaron por el proceso. Espacio
              reservado para completar con testimonios reales.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-pitch-900">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIOS.map((t, i) => (
              <Reveal key={t.id} delay={(i % 6) * 60}>
                <div className="flex h-full flex-col border-t-2 border-dashed border-gold-500 bg-pitch-800/60 p-6">
                  <p className="font-mono text-xs uppercase tracking-widest text-gold-400">
                    Expediente — Testimonio 0{t.id}
                  </p>

                  <div className="mt-4">
                    <PlaceholderPhoto
                      src={t.photo}
                      alt={`Foto de ${t.name}`}
                      label="Foto del jugador/a (retrato o en cancha)"
                      ratio="aspect-square"
                      className="w-24"
                    />
                  </div>

                  <blockquote className="mt-5 flex-1 text-sm italic leading-relaxed text-white/75">
                    “{t.quote}”
                  </blockquote>

                  <div className="mt-5 border-t border-pitch-600 pt-4">
                    <p className="font-display text-lg uppercase text-white">
                      {t.name}
                    </p>
                    <p className="font-mono text-xs uppercase tracking-wide text-turf-400">
                      {t.meta}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
