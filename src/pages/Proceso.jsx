import Eyebrow from "../components/Eyebrow";
import Reveal from "../components/Reveal";
import { NavLink } from "react-router-dom";

const STEPS = [
  {
    n: "01",
    title: "Evaluación",
    summary: "Analizamos nivel deportivo, edad y perfil académico.",
    detail: [
      "Revisamos edad, año de graduación del secundario, posición, pierna hábil y nivel de competencia actual (club, selección, torneos).",
      "Evaluamos el perfil académico: promedio, idioma inglés y disponibilidad para rendir exámenes estandarizados si el programa lo requiere.",
      "Con esa información, definimos si el perfil es apto para becas deportivas, académicas, o una combinación de ambas, y en qué división de competencia universitaria es realista apuntar.",
    ],
  },
  {
    n: "02",
    title: "Perfil y video",
    summary: "Armamos el expediente deportivo y el video de highlights.",
    detail: [
      "Construimos un perfil deportivo completo: datos físicos, posiciones, estadísticas disponibles, historial de clubes/selecciones y referencias de entrenadores.",
      "Coordinamos la producción o selección de un video de highlights que muestre el nivel real de juego, con foco en las jugadas relevantes para la posición.",
      "Preparamos también el expediente académico (certificado analítico, documentación de idioma) que los programas universitarios solicitan junto al perfil deportivo.",
    ],
  },
  {
    n: "03",
    title: "Contacto con programas",
    summary: "Presentamos el expediente a universidades y cuerpos técnicos.",
    detail: [
      "Presentamos el expediente completo (perfil + video) a entrenadores y coordinadores de admisión de programas universitarios en Estados Unidos.",
      "Gestionamos el seguimiento de las respuestas, coordinamos videollamadas o pruebas virtuales cuando el programa lo solicita.",
      "Acompañamos la negociación de la propuesta de beca: porcentaje cubierto, requisitos académicos a mantener y condiciones del programa deportivo.",
    ],
  },
  {
    n: "04",
    title: "Visa y viaje",
    summary: "Organizamos la documentación para el viaje a Estados Unidos.",
    detail: [
      "Una vez aceptada la beca, orientamos sobre la documentación necesaria para el trámite de visa de estudiante (el trámite en sí se realiza ante las autoridades consulares correspondientes).",
      "Coordinamos los tiempos entre la aceptación del programa, el inicio del ciclo académico y la organización logística del viaje.",
      "Brindamos acompañamiento en la etapa de adaptación inicial: qué esperar del campus, del equipo y de la vida académica en Estados Unidos.",
    ],
  },
];

export default function Proceso() {
  return (
    <div>
      <section className="border-b border-pitch-700 bg-pitch-950">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <Reveal>
            <Eyebrow>Cómo trabajamos</Eyebrow>
            <h1 className="mt-3 font-display text-4xl uppercase tracking-wide text-white sm:text-5xl">
              El proceso
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">
              Cuatro etapas, cada una documentada como un expediente propio,
              para que sepas exactamente en qué parte del camino está tu
              postulación.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-pitch-900">
        <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8">
          <div className="space-y-8">
            {STEPS.map((step, i) => (
              <Reveal key={step.n} delay={i * 80}>
                <div className="border-t-2 border-dashed border-gold-500 bg-pitch-800/60 p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <p className="font-mono text-xs uppercase tracking-widest text-gold-400">
                      Expediente {step.n} — Etapa
                    </p>
                    <span className="font-mono text-xs text-white/40">
                      {step.n} / 04
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-3xl uppercase tracking-wide text-white sm:text-4xl">
                    {step.title}
                  </h2>
                  <p className="mt-2 text-sm text-turf-400">{step.summary}</p>

                  <ul className="mt-5 space-y-3 border-t border-pitch-600 pt-5">
                    {step.detail.map((line, idx) => (
                      <li
                        key={idx}
                        className="flex gap-3 text-sm leading-relaxed text-white/70"
                      >
                        <span className="mt-1 font-mono text-xs text-gold-500">
                          →
                        </span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-12 flex flex-col items-start gap-4 border-t-2 border-dashed border-turf-500 bg-pitch-800/60 p-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-display text-xl uppercase tracking-wide text-white">
                ¿Listo para abrir tu expediente?
              </p>
              <NavLink
                to="/contacto"
                className="inline-flex items-center justify-center rounded-sm bg-gold-500 px-6 py-3 font-display text-base uppercase tracking-wide text-pitch-950 transition-colors hover:bg-gold-400"
              >
                Empezar mi proceso
              </NavLink>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
