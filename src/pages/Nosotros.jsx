import Eyebrow from "../components/Eyebrow";
import Reveal from "../components/Reveal";
import FileCard from "../components/FileCard";
import PlaceholderPhoto from "../components/PlaceholderPhoto";

export default function Nosotros() {
  return (
    <div>
      <section className="border-b border-pitch-700 bg-pitch-950">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <Eyebrow>Quiénes somos</Eyebrow>
            <h1 className="mt-3 font-display text-4xl uppercase tracking-wide text-white sm:text-5xl">
              Nosotros
            </h1>
          </Reveal>
        </div>
      </section>

      {/* FOTOS */}
      <section className="border-b border-pitch-700 bg-pitch-900">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid gap-4 sm:grid-cols-3">
            <Reveal>
              <PlaceholderPhoto
                src="/images/nosotros/nosotros-retrato.jpg"
                alt="Retrato profesional del fundador/a"
                label="Retrato profesional — plano medio, fondo neutro"
                tag="Retrato"
                ratio="aspect-[3/4]"
              />
            </Reveal>
            <Reveal delay={80}>
              <PlaceholderPhoto
                src="/images/nosotros/nosotros-campus.jpg"
                alt="Visita a campus universitario en Estados Unidos"
                label="Foto en campus universitario en EE. UU."
                tag="En campus"
                ratio="aspect-[3/4]"
              />
            </Reveal>
            <Reveal delay={160}>
              <PlaceholderPhoto
                src="/images/nosotros/nosotros-jugadores.jpg"
                alt="Con jugadores o clientes de la agencia"
                label="Con jugadores/clientes de la agencia"
                tag="Con jugadores"
                ratio="aspect-[3/4]"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* BIO */}
      <section className="border-b border-pitch-700 bg-pitch-950">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
          <Reveal>
            <FileCard label="Expediente — Fundador/a">
              <div className="space-y-4 text-base leading-relaxed text-white/75">
                <p>
                  [Completar...] Nombre completo del fundador/a de Lobos
                  Sports Academy, su relación con el fútbol (jugador/a,
                  entrenador/a, scout, ex-becado/a) y los años de experiencia
                  en el ámbito.
                </p>
                <p>
                  [Completar...] Formación académica y/o deportiva relevante,
                  incluyendo si pasó por el sistema universitario
                  estadounidense o trabajó directamente con programas de
                  becas.
                </p>
                <p>
                  [Completar...] Motivación personal para fundar la agencia:
                  qué problema vio en el proceso de becas para jugadores
                  latinoamericanos y por qué decidió resolverlo.
                </p>
              </div>
            </FileCard>
          </Reveal>
        </div>
      </section>

      {/* TRAYECTORIA / POR QUÉ EXISTE */}
      <section className="bg-pitch-900">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
          <Reveal>
            <Eyebrow>Nuestra historia</Eyebrow>
            <h2 className="mt-3 font-display text-3xl uppercase tracking-wide text-white sm:text-4xl">
              Trayectoria y por qué existe la agencia
            </h2>
          </Reveal>

          <div className="mt-8 space-y-6">
            <Reveal>
              <FileCard label="Expediente — Origen">
                [Completar...] Contar el origen de Lobos Sports Academy: cómo
                empezó (un caso puntual, una necesidad detectada, una red de
                contactos ya existente con universidades) y en qué año.
              </FileCard>
            </Reveal>
            <Reveal delay={80}>
              <FileCard label="Expediente — Misión">
                [Completar...] Explicar la misión de la agencia: cerrar la
                brecha de información entre jóvenes futbolistas
                latinoamericanos y las oportunidades de becas deportivas y
                académicas en Estados Unidos.
              </FileCard>
            </Reveal>
            <Reveal delay={160}>
              <FileCard label="Expediente — Visión">
                [Completar...] Describir hacia dónde va la agencia: cantidad
                de programas con los que buscan trabajar, países de
                Latinoamérica a los que quieren llegar, etc.
              </FileCard>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
